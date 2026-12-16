import { TODAY, outstanding, packetReady, createDocumentRequest, reviewContribution, submitPacket, addEvent } from './model.mjs?v=20261216-10';

export const workflowSteps=[
  {id:'trigger',key:'wfTrigger',glyph:'sync'},
  {id:'collect',key:'wfCollect',glyph:'file'},
  {id:'validate',key:'wfValidate',glyph:'check'},
  {id:'submit',key:'wfSubmit',glyph:'send'},
  {id:'followup',key:'wfFollowup',glyph:'clock'},
  {id:'reconcile',key:'wfReconcile',glyph:'chart'},
];

export function initialWorkflows(rows) {
  return Object.fromEntries([...new Set(rows.map(row=>row.customer))].map(customer=>{
    const row=rows.find(row=>row.customer===customer);
    return [customer,{enabled:true,version:3,runs:[],config:{
      trigger:'invoice',tms:true,mailbox:true,autoRequest:true,signatureRequired:row.docs.some(doc=>doc.kind==='receipt'),
      requestDelayHours:2,receiptReminderHours:24,maxReceiptReminders:2,receiptEscalationHours:72,
      matchPO:true,autoSubmit:true,channel:row.channel,approvalCheckHours:12,
      approvalReminderDays:3,approvalEscalationDays:7,beforeDueDays:5,afterDueDays:3,escalateAfterDays:customer==='Alimentos Los Peumos'?3:7,
      escalateTo:customer==='Alimentos Los Peumos'?'cfo':'manager',autoReconcile:true,
    }}];
  }));
}

export function validWorkflowConfig(config) {
  const ranges={requestDelayHours:[0,168],receiptReminderHours:[1,168],maxReceiptReminders:[0,10],receiptEscalationHours:[1,720],approvalCheckHours:[1,168],approvalReminderDays:[1,30],approvalEscalationDays:[1,60],beforeDueDays:[0,60],afterDueDays:[1,60],escalateAfterDays:[1,90]};
  return Object.entries(ranges).every(([key,[min,max]])=>Number.isInteger(config[key]) && config[key]>=min && config[key]<=max)
    && config.receiptEscalationHours>=config.receiptReminderHours
    && config.approvalEscalationDays>=config.approvalReminderDays
    && config.escalateAfterDays>=config.afterDueDays
    && ['invoice','delivery'].includes(config.trigger) && ['email','ariba','coupa'].includes(config.channel)
    && ['manager','cfo'].includes(config.escalateTo);
}

const atHours=hours=>new Date(Date.parse(`${TODAY}T09:12:00Z`)+hours*3600000).toISOString();
const signatureValid=doc=>doc?.status==='verified' || (doc?.validation?.signature && doc.validation.delivery && doc.validation.reference);

// A deterministic preview of the configured workflow. No network calls or schedules.
export function previewWorkflow(row, workflow) {
  const config=workflow.config;
  const trace=[];
  const event=(step,key,state='done',params={},afterHours=0)=>trace.push({step,key,state,params,at:atHours(afterHours)});
  const finish=(status,node,attention=false)=>({id:`RUN-${row.id}-${workflow.runs.length+1}`,invoiceId:row.id,customer:row.customer,at:atHours(0),status,node,attention,trace});
  if(!workflow.enabled){event('trigger','wfEventPaused','waiting');return finish('paused','trigger');}
  event('trigger',config.trigger==='invoice'?'wfEventInvoice':'wfEventDelivery');
  event('collect','wfEventERP','done',{count:row.docs.filter(doc=>doc.source==='sap').length});
  const receipt=row.docs.find(doc=>doc.kind==='receipt');
  if(receipt && receipt.status==='missing') {
    event('collect','wfEventSearch','done',{sources:[config.tms?'TMS':'',config.mailbox?'wfMailbox':''].filter(Boolean).join(' / ')});
    if(config.autoRequest) {
      event('collect','wfEventRequest','done',{company:receipt.owner||'wfCarrier'},config.requestDelayHours);
      if(config.maxReceiptReminders>0)event('collect','wfEventDocumentReminder','planned',{hours:config.receiptReminderHours,attempts:config.maxReceiptReminders},config.requestDelayHours+config.receiptReminderHours);
      event('exception','wfEventDocumentEscalation','planned',{hours:config.receiptEscalationHours,role:config.escalateTo},config.requestDelayHours+config.receiptEscalationHours);
    } else event('collect','wfEventRequestDisabled','waiting');
    return finish('waiting_documents','collect');
  }
  event('collect','wfEventDocumentsFound');
  if(row.issue==='po_mismatch' || row.docs.some(doc=>doc.status==='invalid')) {
    event('validate','wfEventMismatch','blocked');event('exception','wfEventExceptionOwner','planned',{role:config.escalateTo});
    return finish('exception','validate',true);
  }
  if(receipt && config.signatureRequired && !signatureValid(receipt)) {
    event('validate','wfEventSignatureMissing','blocked');
    event('collect','wfEventRequestReplacement','planned');
    if((receipt.versions?.length||0)>config.maxReceiptReminders){event('exception','wfEventExceptionOwner','planned',{role:config.escalateTo});return finish('exception','validate',true);}
    event('exception','wfEventDocumentEscalation','planned',{hours:config.receiptEscalationHours,role:config.escalateTo},config.receiptEscalationHours);
    return finish('waiting_documents','validate');
  }
  event('validate','wfEventValidated');
  if(!packetReady(row)){event('validate','wfEventPendingValidation','waiting');return finish('waiting_documents','validate');}
  if(!config.autoSubmit && row.delivery==='not_sent'){event('submit','wfEventSubmitDisabled','waiting');return finish('paused','submit');}
  event('submit',row.portalRef?'wfEventSubmissionReceipt':'wfEventAutoSubmit','done',{channel:config.channel,reference:row.portalRef||row.id});
  if(row.buyer!=='approved') {
    event('followup','wfEventApprovalPoll','planned',{hours:config.approvalCheckHours},config.approvalCheckHours);
    event('followup','wfEventApprovalReminder','planned',{days:config.approvalReminderDays},config.approvalReminderDays*24);
    event('exception','wfEventApprovalEscalation','planned',{days:config.approvalEscalationDays,role:config.escalateTo},config.approvalEscalationDays*24);
    return finish('waiting_approval','followup');
  }
  event('followup','wfEventApproved');
  if(outstanding(row)===0 && row.paidAmount>0) {
    event('reconcile','wfEventCashMatched');
    if(config.autoReconcile){event('reconcile','wfEventReconciled');event('followup','wfEventStopReminders');return finish('reconciled','reconcile');}
    return finish('waiting_reconciliation','reconcile',true);
  }
  if(row.payment==='partial')event('followup','wfEventRemittance','planned');
  if(row.promise)event('followup','wfEventPromise','waiting',{date:row.promise});
  else event('followup','wfEventRequestDate','planned');
  event('followup','wfEventPaymentReminders','planned',{before:config.beforeDueDays,after:config.afterDueDays});
  const followupAge=Math.max(0,Math.round((Date.parse(TODAY)-Date.parse(row.promise||row.due))/86400000));
  if(followupAge>=config.escalateAfterDays) {
    event('exception','wfEventPaymentEscalation','done',{days:config.escalateAfterDays,role:config.escalateTo});
    return finish('escalated','followup',true);
  }
  return finish('collecting','followup');
}

export function applyCustomerAutomation(row, workflow) {
  if(workflow.enabled) {
    for(const doc of row.docs){if(doc.kind==='receipt' && doc.source==='internal'){doc.source='carrier';doc.owner='Transportista asignado';}if(doc.kind==='service')doc.source='sap';}
    if(row.documentRequest?.state==='draft' && workflow.config.autoRequest) {
      createDocumentRequest(row,row.documentRequest.recipient);
      row.documentRequest.due=atHours(workflow.config.receiptEscalationHours).slice(0,10);
    }
    const receipt=row.docs.find(doc=>doc.kind==='receipt');
    if(row.documentRequest?.state==='review' && signatureValid(receipt))reviewContribution(row,true);
    if(row.issue==='ready' && workflow.config.autoSubmit)submitPacket(row);
    if(row.issue==='login'){row.issue='waiting';row.checked=`${TODAY} 09:12`;}
    if(outstanding(row)===0 && row.paidAmount>0 && row.issue!=='done' && workflow.config.autoReconcile){row.issue='done';row.payment='paid';addEvent(row,'payment_reconciled');}
  }
  const run=previewWorkflow(row,workflow);
  workflow.runs.unshift(run);
  row.automation={runId:run.id,status:run.status,attention:run.attention};
  return run;
}

export function prepareAutomatedInvoices(rows,workflows) {
  rows.forEach(row=>applyCustomerAutomation(row,workflows[row.customer]));
}

export const needsIntervention=row=>Boolean(row.automation?.attention);
