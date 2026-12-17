import { workflowSteps } from './workflow-model.mjs?v=20261217-2';
import { carrierFor } from './transport-model.mjs?v=20261217-2';

const statusTone=status=>['exception','escalated','carrier_escalated'].includes(status)?'amber':['reconciled','received'].includes(status)?'green':'neutral';
const roles={cfo:'wfCFO',manager:'wfManager',logistics:'trLogistics'};
export const replace=(text,params)=>Object.entries(params).reduce((value,[key,entry])=>value.replaceAll(`{${key}}`,entry),text);

export function renderWorkflowGrid(rows,policies,workflows,ui) {
  const {t,esc,icon,pill}=ui;
  return `<div class="page-heading"><div><h1>${t('wfTitle')}</h1><p>${t('wfSubtitle')}</p></div></div><div class="playbook-grid">${Object.entries(workflows).map(([name,workflow])=>{
    const row=rows.find(row=>row.customer===name),policy=policies[name];
    return `<button class="procedure-overview-card" data-action="procedure-customer" data-customer="${esc(name)}" aria-label="${t('wfOpen')}: ${esc(name)}"><span class="procedure-card-header"><span class="customer-symbol">${esc(name[0])}</span>${pill(t(workflow.enabled?'wfActive':'wfPaused'),workflow.enabled?'green':'neutral')}</span><strong class="procedure-card-name">${esc(name)}</strong><small class="procedure-card-version">${t(workflow.config.channel)} · ${replace(t('wfVersion'),{version:workflow.version})}</small><span class="workflow-card-sources"><span>SAP</span>${carrierFor(row)?`<span>${esc(carrierFor(row))}</span>`:''}</span><span class="procedure-card-rule"><small>${t('processPaymentDays')}</small><strong>${policy.payDays.length?policy.payDays.map(day=>day==='last'?t('processLastDay'):day).join(' / '):t('processNoFixedDays')}</strong><span>${policy.payDays.length?t('processLeadRule').replace('{days}',policy.leadDays):t('processFlexibleRule')}</span></span><span class="procedure-card-docs"><small>${t('wfRequired')}</small><span>${row.docs.map(doc=>t(doc.kind)).join(' · ')}</span></span><span class="procedure-card-open">${t('wfOpen')}${icon('arrow',16)}</span></button>`;
  }).join('')}</div>`;
}

export function configFields(config,{t,esc}) {
  const check=(key,label)=>`<label class="workflow-check"><input type="checkbox" data-workflow-field="${key}" ${config[key]?'checked':''}/><span>${t(label)}</span></label>`;
  const number=(key,label,min=0,max=168)=>`<label class="workflow-field"><span>${t(label)}</span><input type="number" min="${min}" max="${max}" step="1" required data-workflow-field="${key}" value="${esc(config[key])}"/></label>`;
  const select=(key,label,options)=>`<label class="workflow-field"><span>${t(label)}</span><select data-workflow-field="${key}">${options.map(([value,labelKey])=>`<option value="${value}" ${config[key]===value?'selected':''}>${t(labelKey)}</option>`).join('')}</select></label>`;
  const note=key=>`<p class="workflow-config-note">${t(key)}</p>`;
  return {check,number,select,note};
}

function renderConfig(step,row,config,policy,ui) {
  const {t,esc,icon,button}=ui;
  const {check,number,select,note}=configFields(config,ui);
  const carrier=carrierFor(row);
  const role=()=>select('escalateTo','wfEscalateTo',[['manager','wfManager'],['cfo','wfCFO']]);
  const docs=`<h3>${t('wfRequired')}</h3><ul class="process-document-requirements">${row.docs.map(doc=>`<li>${icon('file',16)}<span><strong>${t(doc.kind)}</strong><small>${t(['invoice','po','tax_invoice','service'].includes(doc.kind)?'wfERP':'transport')}${doc.kind==='receipt'&&config.signatureRequired?` · ${t('wfSignature')}`:''}</small></span><span>${doc.kind==='tax_invoice'?'PDF + XML':'PDF'}</span></li>`).join('')}</ul>`;
  let fields='';
  if(step==='trigger')fields=select('trigger','wfTriggerLabel',[['invoice','wfTriggerInvoice'],['delivery','wfTriggerDelivery']])+note('wfTriggerNote');
  if(step==='collect')fields=`<h3>${t('wfSources')}</h3><div class="workflow-source-options"><div class="workflow-source-fixed">${icon('check',15)} ${t('wfERP')}</div></div>${note(carrier?'wfSourceNote':'wfSourceNoteService')}${docs}${carrier?`<div class="workflow-carrier-link">${icon('truck',20)}<div><small>${t('receipt')}</small><strong>${esc(carrier)}</strong><p>${t('wfCarrierOwns')}</p></div>${button(t('trOpen'),'view-transport',`type="button" data-carrier="${esc(carrier)}"`,'secondary')}</div>`:''}`;
  if(step==='validate')fields=`${check('matchPO','wfMatchPO')}${row.docs.some(doc=>doc.kind==='receipt')?check('signatureRequired','wfSignature'):''}${note('wfValidationNote')}${docs}${note('wfNoInvalid')}`;
  if(step==='submit')fields=`${check('autoSubmit','wfAutoSubmit')}${select('channel','wfChannel',[['ariba','ariba'],['coupa','coupa'],['email','email']])}${note('wfSubmissionNote')}<p class="workflow-config-note"><strong>${t('processReceiveWindow')}</strong><br/>${esc(policy.submission)}</p><div class="workflow-rule-summary">${icon('check',16)} ${t('processCompletePacket')}<br/>${icon('file',16)} ${t('processSubmissionReceipt')}</div>`;
  if(step==='followup')fields=`<div class="workflow-fields">${number('approvalCheckHours','wfApprovalCheck',1)}${number('approvalReminderDays','wfApprovalReminder',1,30)}${number('approvalEscalationDays','wfApprovalEscalation',1,60)}${number('beforeDueDays','wfBeforeDue',0,60)}${number('afterDueDays','wfAfterDue',1,60)}${number('escalateAfterDays','wfEscalationDays',1,90)}${role()}</div>${note(policy.payDays.length?'wfFixedDates':'wfFlexibleDates')}${note('wfStopRule')}`;
  if(step==='reconcile')fields=check('autoReconcile','wfAutoReconcile')+note('wfReconcileNote')+`<ul class="process-document-requirements"><li>${icon('file',16)}<span><strong>${t('processCashEvidence')}</strong><small>${t('wfERP')}</small></span></li><li>${icon('file',16)}<span><strong>${t('processRemittance')}</strong><small>${t('wfMailbox')}</small></span></li></ul>`;
  if(step==='exception')fields=note('wfExceptionNote')+`<div class="workflow-fields">${number('escalateAfterDays','wfEscalationDays',1,90)}${role()}</div>`;
  return configSection(workflowSteps,step,fields,ui);
}

export function configSection(steps,step,fields,{t,icon}) {
  const label=steps.find(item=>item.id===step)?.key || 'wfException';
  return `<section class="selected-process-step"><div class="procedure-section-heading"><div><small>${t('wfConfig')}</small><h2>${t(label)}</h2></div>${icon('sync',20)}</div><form id="workflow-config-form" class="workflow-config-form">${fields}</form></section>`;
}

export function traceMessage(event,{t,date}) {
  return replace(t(event.key),Object.fromEntries(Object.entries(event.params).map(([key,value])=>[key,key==='role'?t(roles[value]):key==='channel'?t(value):key==='date'?date(value):String(value).replaceAll('wfMailbox',t('wfMailbox')).replaceAll('wfCarrier',t('wfCarrier'))])));
}

export function renderRuns(rows,workflow,runId,invoiceId,dirty,ui,steps=workflowSteps,labels={history:'wfRunHistory',select:'wfSelectInvoice'}) {
  const {t,esc,icon,button,pill,locale}=ui;
  const run=workflow.runs.find(run=>run.id===runId)||workflow.runs[0];
  const time=at=>new Intl.DateTimeFormat(locale==='es'?'es-MX':'en-US',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(new Date(at));
  return `<section class="workflow-run-controls"><label class="workflow-field"><span>${t(labels.select)}</span><select id="workflow-test-invoice">${rows.map(row=>`<option value="${row.id}" ${invoiceId===row.id?'selected':''}>${row.id} · ${esc(row.customer)}</option>`).join('')}</select></label>${button(t('wfTest'),'workflow-test',dirty||!workflow.enabled?'disabled':'','secondary')}</section><div class="workflow-runs-layout"><aside class="workflow-run-list"><h2>${t(labels.history)}</h2>${workflow.runs.map(entry=>`<button data-action="workflow-run" data-run="${entry.id}" class="${entry.id===run?.id?'selected':''}"><strong>${entry.invoiceId}</strong><small>${t('wfStatus_'+entry.status)}</small><span>${time(entry.at)}</span></button>`).join('')}</aside><section class="workflow-trace">${run?`<header><div><h2>${t('wfTrace')} · ${run.invoiceId}</h2><p>${t('wfRunNote')}</p></div>${pill(t('wfStatus_'+run.status),statusTone(run.status))}</header><ol>${run.trace.map(event=>`<li class="trace-${event.state}"><span class="workflow-trace-icon">${icon(event.state==='done'?'check':event.state==='blocked'?'alert':'clock',15)}</span><div><small>${t(steps.find(step=>step.id===event.step)?.key||'wfException')}</small><p>${esc(traceMessage(event,ui))}</p><time>${time(event.at)}</time></div>${pill(t(({done:'wfDone',planned:'wfPlanned',waiting:'wfWaiting',blocked:'wfBlocked'})[event.state]),event.state==='blocked'?'amber':event.state==='done'?'green':'neutral')}</li>`).join('')}</ol>`:`<p>${t('wfNoRuns')}</p>`}</section></div>`;
}

export function workflowHeader(name,subtitle,{workflow,dirty,view},{t,esc,icon,button,pill}) {
  return `<button class="back-link" data-action="procedure-back">${icon('back',16)}${t('wfBack')}</button><div class="procedure-detail-view"><header class="procedure-header workflow-header"><div><h1>${esc(name)}</h1><p>${replace(t('wfVersion'),{version:workflow.version})} · ${subtitle}</p></div><div class="workflow-header-actions">${pill(t(workflow.enabled?'wfActive':'wfPaused'),workflow.enabled?'green':'neutral')}${button(t(workflow.enabled?'wfPause':'wfActivate'),'workflow-toggle','','secondary')}${button(t('wfSave'),'workflow-save',dirty?'':'disabled','primary')}</div></header><div class="workflow-save-status"><span class="workflow-dirty" ${dirty?'':'hidden'}>${t('wfDirty')} · ${t('wfSaveFirst')}</span></div><div class="tabs workflow-tabs"><button data-action="workflow-view" data-view="flow" class="${view==='flow'?'selected':''}">${t('wfFlow')}</button><button data-action="workflow-view" data-view="runs" class="${view==='runs'?'selected':''}">${t('wfRuns')} <span>${workflow.runs.length}</span></button></div>`;
}

export const sourceCards=(sources,{t,esc,icon})=>`<div class="workflow-sources">${sources.map(([label,glyph,hint])=>`<div>${icon(glyph,19)}<span><strong>${esc(label)}</strong><small>${esc(hint||t('wfAutomatic'))}</small></span>${icon('check',15)}</div>`).join('')}</div>`;

// `escalateFrom` is the step whose failure leads to the bottom box. That box is an exception
// that returns to the start, unless `last` makes it the numbered final step.
export function processMap(steps,{step,nodeHint,title,hint,exceptionHint,last,escalateFrom,testDisabled},{t,icon,button}) {
  return `<section class="process-section"><div class="procedure-section-heading"><div><h2>${t(title)}</h2><p>${t(hint)}</p></div>${button(t('wfTest'),'workflow-test',testDisabled?'disabled':'','secondary')}</div><div class="process-map" id="payment-process-graph" data-escalate-from="${escalateFrom}" ${last?'data-final':''}><svg class="process-connections" aria-hidden="true"><defs><marker id="process-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--brand)"/></marker><marker id="process-return-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--warning)"/></marker></defs><g class="process-paths"></g></svg><ol class="process-nodes">${steps.map((node,index)=>`<li class="process-position-${index}"><button class="process-node ${step===node.id?'selected':''}" data-action="procedure-stage" data-stage="${node.id}" data-process-node="${node.id}" aria-pressed="${step===node.id}"><span class="process-node-top"><span>${index+1}</span>${icon(node.glyph,18)}</span><strong>${t(node.key)}</strong><small>${nodeHint(node.id)}</small><em>${t('wfAutomatic')}</em></button></li>`).join('')}<li class="process-repair-position"><button class="process-node process-repair ${step==='exception'?'selected':''}" data-action="procedure-stage" data-stage="exception" data-process-node="exception" aria-pressed="${step==='exception'}">${last?`<span class="process-final-number">${steps.length+1}</span>${icon(last.glyph,18)}`:icon('alert',18)}<span><strong>${t(last?last.key:'wfException')}</strong><small>${last?last.hint:t(exceptionHint)}</small></span></button></li></ol></div></section>`;
}

export const workflowNotes=(notes,noteDraft,{t,esc,icon,button})=>`<section class="procedure-notes"><div class="procedure-section-heading"><h2>${t('processNotesTitle')}</h2>${icon('book',17)}</div><ul>${notes.map(note=>`<li>${esc(note)}</li>`).join('')}</ul><form id="procedure-note-form"><label class="form-label" for="procedure-note">${t('processAddNote')}</label><textarea id="procedure-note" rows="2" maxlength="1000" placeholder="${t('processNotePlaceholder')}">${esc(noteDraft)}</textarea><div>${button(t('processSaveNote'),'procedure-save-note','type="submit"','secondary')}</div></form></section>`;

export function renderWorkflowDetail(rows,policies,customer,step,noteDraft,ui,automation,calendar) {
  const {t,button}=ui;
  const row=rows.find(row=>row.customer===customer), policy=policies[customer];
  const {workflow,draft,dirty,view,runId,invoiceId}=automation;
  const customerRows=rows.filter(row=>row.customer===customer);
  const carrier=carrierFor(row);
  const nodeHint=id=>id==='trigger'?'SAP':id==='collect'?(carrier?`SAP + ${t('wfCarrierHint')}`:'SAP'):id==='submit'?t(draft.channel):id==='followup'?`${draft.approvalCheckHours} h · ${t('wfAutomatic')}`:t('wfAutomatic');
  return `${workflowHeader(customer,t(workflow.config.channel),automation,ui)}
    ${view==='runs'?renderRuns(customerRows,workflow,runId,invoiceId,dirty,ui):`${sourceCards([[t('wfERP'),'sync'],...(carrier?[[carrier,'truck',t('transport')]]:[])],ui)}${processMap(workflowSteps,{step,nodeHint,title:'wfMap',hint:'wfMapHint',exceptionHint:'wfExceptionHint',escalateFrom:'validate',testDisabled:dirty||!workflow.enabled},ui)}<div class="procedure-details-layout"><div>${renderConfig(step,row,draft,policy,ui)}${workflowNotes(policy.notes,noteDraft,ui)}</div><aside class="procedure-calendar-rail">${calendar(policy,ui)}<section class="procedure-contact"><h2>${t('wfEscalateTo')}</h2><p>${t(roles[draft.escalateTo])}</p>${button(t('manage'),'open',`data-id="${row.id}"`,'secondary')}</section></aside></div>`}</div>`;
}

export function drawWorkflowGraph() {
  const graph=document.querySelector('#payment-process-graph');if(!graph)return;
  const svg=graph.querySelector('svg'),group=svg.querySelector('.process-paths'),frame=graph.getBoundingClientRect(),boxes={};
  svg.setAttribute('viewBox',`0 0 ${frame.width} ${frame.height}`);
  graph.querySelectorAll('[data-process-node]').forEach(el=>{const box=el.getBoundingClientRect();boxes[el.dataset.processNode]={x:box.left-frame.left,y:box.top-frame.top,w:box.width,h:box.height};});
  const path=(d,back=false)=>`<path d="${d}" fill="none" stroke="var(--${back?'warning':'brand'})" stroke-width="1.4" ${back?'stroke-dasharray="5 4"':''} marker-end="url(#process-${back?'return-arrow':'arrow'})"/>`;
  const edges=[],order=Object.keys(boxes).filter(id=>id!=='exception');
  for(let index=0;index<order.length-1;index++){const a=boxes[order[index]],b=boxes[order[index+1]];if(Math.abs(a.y-b.y)<10){const right=b.x>a.x;edges.push(path(`M${right?a.x+a.w:a.x} ${a.y+a.h/2} L${right?b.x:b.x+b.w} ${b.y+b.h/2}`));}else edges.push(path(`M${a.x+a.w/2} ${a.y+a.h} L${b.x+b.w/2} ${b.y}`));}
  const reject=boxes[graph.dataset.escalateFrom],exception=boxes.exception,retry=boxes.trigger;
  edges.push(path(`M${reject.x+reject.w} ${reject.y+reject.h/2} H${frame.width-7} V${exception.y+exception.h/2} H${exception.x+exception.w}`,true));
  if(!('final' in graph.dataset))edges.push(path(`M${exception.x} ${exception.y+exception.h/2} H7 V${retry.y+retry.h/2} H${retry.x}`,true));
  group.innerHTML=edges.join('');
}
