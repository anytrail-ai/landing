import { transportSteps, escalationStep, followUps, carrierFor, deliveryRef, pendingDeliveries, nextAttempt } from './transport-model.mjs?v=20261217-2';
import { replace, traceMessage, configFields, configSection, renderRuns, workflowHeader, sourceCards, processMap, workflowNotes } from './workflow-ui.mjs?v=20261217-2';

const customersOf=(rows,name)=>[...new Set(rows.filter(row=>carrierFor(row)===name).map(row=>row.customer))];
const firstRoute=config=>config.portal?'portal':config.channel;
const eventTime=(at,locale)=>new Intl.DateTimeFormat(locale==='es'?'es-MX':'en-US',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(new Date(at));

function fallback(config,t) {
  if(config.portal)return replace(t('trThen'),{route:t(`trRoute_${config.channel}`).toLowerCase().replace('whatsapp','WhatsApp')});
  if(config.channel==='call')return replace(t('trDirectCall'),{max:config.escalateAfter});
  return config.call?t('trThenCall'):replace(t('trEscalateHint'),{max:config.escalateAfter});
}

function renderPending(rows,transports,ui,showCarrier=true) {
  const {t,esc,icon,button,locale}=ui;
  const pending=pendingDeliveries(rows);
  const step=event=>event?`<span>${esc(traceMessage(event,ui))}</span><small>${eventTime(event.at,locale)}</small>`:'—';
  return `<section class="queue-section transport-pending"><header><div><h2>${t('trPendingTitle')} <b>${pending.length}</b></h2><p>${t('trPendingHint')}</p></div></header>${pending.length?`<div class="table-scroll" tabindex="0" role="region" aria-label="${t('trPendingTitle')}"><table class="invoice-table"><thead><tr><th>${t('trDelivery')}</th>${showCarrier?`<th>${t('trCarrierColumn')}</th>`:''}<th>${t('trLast')}</th><th>${t('trNext')}</th><th><span class="sr-only">${t('next')}</span></th></tr></thead><tbody>${pending.map(row=>{
    const name=carrierFor(row),flow=transports[name],attempt=nextAttempt(row,flow);
    const trace=flow.runs.find(run=>run.invoiceId===row.id)?.trace||[];
    return `<tr><td><strong>${esc(deliveryRef(row))}</strong><small>${row.id} · ${esc(row.customer)}</small></td>${showCarrier?`<td><button class="text-link" data-action="view-transport" data-carrier="${esc(name)}">${esc(name)}</button></td>`:''}<td class="transport-step">${step(trace.filter(event=>event.state!=='planned').at(-1))}</td><td class="transport-step">${step(trace.find(event=>event.state==='planned'))}</td><td>${attempt&&!row.transport?.attention?button(`${icon({portal:'globe',whatsapp:'chat',call:'phone'}[attempt],15)}${t(`trDo_${attempt}`)}`,'transport-attempt',`data-id="${row.id}" data-via="${attempt}"`):button(t('trSeeInvoice'),'open',`data-id="${row.id}"`,'secondary')}</td></tr>`;
  }).join('')}</tbody></table></div>`:`<p class="transport-clear">${icon('check',17)} ${t('trAllReceived')}</p>`}</section>`;
}

export function renderTransportGrid(rows,transports,ui) {
  const {t,esc,icon,pill}=ui;
  return `<div class="page-heading"><div><h1>${t('trTitle')}</h1><p>${t('trSubtitle')}</p></div></div>${renderPending(rows,transports,ui)}<div class="playbook-grid">${Object.entries(transports).map(([name,flow])=>{
    const {config}=flow,count=pendingDeliveries(rows).filter(row=>carrierFor(row)===name).length;
    const sources=[config.tms?'TMS':'',config.mailbox?t('wfMailbox'):'',config.portal?t('trRoute_portal'):''].filter(Boolean);
    return `<button class="procedure-overview-card" data-action="procedure-customer" data-customer="${esc(name)}" aria-label="${t('wfOpen')}: ${esc(name)}"><span class="procedure-card-header"><span class="customer-symbol">${icon('truck',16)}</span>${pill(t(flow.enabled?'wfActive':'wfPaused'),flow.enabled?'green':'neutral')}</span><strong class="procedure-card-name">${esc(name)}</strong><small class="procedure-card-version">${count?replace(t(count===1?'trPendingOne':'trPendingMany'),{count}):t('trPendingNone')} · ${replace(t('wfVersion'),{version:flow.version})}</small><span class="workflow-card-sources">${sources.map(source=>`<span>${source}</span>`).join('')}</span><span class="procedure-card-rule"><small>${t('trHowTitle')}</small><strong>${t(`trRoute_${firstRoute(config)}`)}</strong><span>${fallback(config,t)}</span></span><span class="procedure-card-docs"><small>${t('trServes')}</small><span>${customersOf(rows,name).map(esc).join(' · ')}</span></span><span class="procedure-card-open">${t('wfOpen')}${icon('arrow',16)}</span></button>`;
  }).join('')}</div>`;
}

function summary(config,{t}) {
  const {reminders,calls}=followUps(config);
  const count=(value,one,many)=>replace(t(value===1?one:many),{count:value});
  return `${[reminders?count(reminders,'trReminderOne','trReminderMany'):'',calls?count(calls,'trCallOne','trCallMany'):''].filter(Boolean).join(' + ')} → ${t(config.escalateTo==='logistics'?'trLogistics':'wfManager')}`;
}

function renderConfig(step,flow,config,ui) {
  const {t,icon}=ui;
  const {check,number,select,note}=configFields(config,ui);
  const evidence=(label,hint)=>`<li>${icon('file',16)}<span><strong>${t(label)}</strong><small>${t(hint)}</small></span></li>`;
  const fields={
    trigger:()=>select('trigger','trTriggerLabel',[['delivery','trTriggerDelivery'],['invoice','trTriggerInvoice']])+note('trTriggerNote'),
    search:()=>check('tms','trTMS')+check('mailbox','trMailbox')+(flow.profile.portalHost?`${check('portal','trPortal')}<div class="workflow-fields">${number('portalCheckHours','trPortalEvery',1,72)}</div>${note('trSearchNote')}`:note('trNoPortal')),
    contact:()=>`<div class="workflow-fields">${select('channel','trChannel',[['email','trRoute_email'],['whatsapp','trRoute_whatsapp'],['call','trRoute_call']])}${number('contactAfterHours','trContactAfter')}${number('reminderHours','trReminder',1)}${number('maxReminders','trMaxReminders',0,10)}</div>${note('trContactNote')}`,
    call:()=>`${check('call','trCallEnabled')}<div class="workflow-fields">${number('callAfterHours','trCallAfter')}${number('callFrom','trCallFrom',0,23)}${number('callTo','trCallTo',1,24)}</div>${note('trCallNote')}`,
    validate:()=>check('requestReplacement','trReplace')+note('trValidateNote'),
    attach:()=>`${note('trAttachNote')}<h3>${t('trAttachEvidence')}</h3><ul class="process-document-requirements">${evidence('trEvidenceFile','trEvidenceFileHint')}${evidence('trEvidenceSource','trEvidenceSourceHint')}</ul>`,
    exception:()=>`${note('trExceptionNote')}<div class="workflow-fields">${number('escalateAfter','trEscalateAfter',1,15)}${select('escalateTo','wfEscalateTo',[['logistics','trLogistics'],['manager','wfManager']])}</div><p class="workflow-rule-summary">${icon('users',16)} ${summary(config,ui)}</p>`,
  }[step]();
  return configSection([...transportSteps,escalationStep],step,fields,ui);
}

export function renderTransportDetail(rows,transports,name,step,noteDraft,ui,automation) {
  const {t,esc,icon}=ui;
  const {workflow:flow,draft,dirty,view,runId,invoiceId}=automation;
  const {profile}=flow,carrierRows=rows.filter(row=>carrierFor(row)===name);
  const nodeHint=id=>({
    trigger:()=>draft.trigger==='delivery'?'TMS':'SAP',
    search:()=>[draft.tms?'TMS':'',draft.mailbox?t('wfMailbox'):'',draft.portal?t('trRoute_portal'):''].filter(Boolean).join(' + ')||t('trOff'),
    contact:()=>draft.channel==='call'?t('trContactSkipped'):t(`trRoute_${draft.channel}`),
    call:()=>draft.call?replace(t('trCallsHint'),{from:draft.callFrom,to:draft.callTo}):t('trOff'),
  }[id]||(()=>t('wfAutomatic')))();
  const sources=[...(draft.tms?[['TMS','sync']]:[]),...(draft.mailbox?[[t('wfMailbox'),'file']]:[]),...(draft.portal?[[t('trRoute_portal'),'globe',profile.portalHost]]:[]),...(draft.channel==='whatsapp'?[['WhatsApp','chat',profile.phone]]:[]),...(draft.call?[[t('trRoute_call'),'phone',profile.phone]]:[])];
  return `${workflowHeader(name,t(`trRoute_${firstRoute(flow.config)}`),automation,ui)}
    ${view==='runs'?renderRuns(carrierRows,flow,runId,invoiceId,dirty,ui,[...transportSteps,escalationStep],{history:'trRunHistory',select:'trSelectDelivery'}):`${pendingDeliveries(carrierRows).length?renderPending(carrierRows,transports,ui,false):''}${sourceCards(sources,ui)}${processMap(transportSteps,{step,nodeHint,title:'trMap',hint:'trMapHint',last:{...escalationStep,hint:replace(t('trEscalateHint'),{max:draft.escalateAfter||'—'})},escalateFrom:'call',testDisabled:dirty||!flow.enabled},ui)}<div class="procedure-details-layout"><div>${renderConfig(step,flow,draft,ui)}${workflowNotes(profile.notes,noteDraft,ui)}</div><aside class="procedure-calendar-rail transport-rail"><section class="procedure-contact"><h2>${t('trContactTitle')}</h2><p>${esc(profile.contact)}</p><p>${esc(profile.phone)}</p><p>${esc(profile.email)}</p></section>${profile.portalHost?`<section class="procedure-contact"><h2>${t('trPortalTitle')}</h2><p>${esc(profile.portalHost)}</p><p class="transport-connected">${icon('check',14)} ${t('trPortalAccess')}</p></section>`:''}<section class="procedure-contact"><h2>${t('trServes')}</h2>${customersOf(rows,name).map(customer=>`<p>${esc(customer)}</p>`).join('')}</section><section class="procedure-contact"><h2>${t('wfEscalateTo')}</h2><p>${t(draft.escalateTo==='logistics'?'trLogistics':'wfManager')}</p></section></aside></div>`}</div>`;
}

// Each line appears in turn through CSS; reduced motion shows the whole exchange at once.
const delay=(index,seconds)=>`style="--reveal:${(index*seconds).toFixed(1)}s"`;
export function renderAttempt(row,flow,via,ui) {
  const {t,esc,icon,date}=ui,{profile}=flow;
  const request=row.documentRequest;
  const say=key=>esc(replace(t(key),{contact:profile.contact,reference:request.deliveryRef,date:date(request.deliveryDate),destination:request.destination}));
  const note=`<p class="demo-note">${t('trSimulated')}</p>`;
  const party=glyph=>`<div class="destination"><span class="channel-icon">${icon(glyph,22)}</span><div><strong>${esc(profile.contact)} · ${esc(carrierFor(row))}</strong><span>${esc(profile.phone)}</span></div></div>`;
  if(via==='portal')return {title:t('trPortalModal'),body:`<div class="carrier-portal"><div class="carrier-portal-bar">${icon('globe',13)}<span>${esc(profile.portalHost)}</span></div><div class="carrier-portal-page"><strong>${esc(carrierFor(row))}</strong><dl><div><dt>${t('trPortalSearch')}</dt><dd>${esc(request.deliveryRef)}</dd></div><div class="reveal" ${delay(2,.8)}><dt>${t('trPortalStatus')}</dt><dd>${t('trPortalDelivered')} · ${date(request.deliveryDate)}</dd></div><div class="reveal" ${delay(3,.8)}><dt>${t('trPortalFile')}</dt><dd>${icon('file',13)} POD-${esc(request.deliveryRef)}-signed.pdf</dd></div></dl></div></div><ol class="portal-steps">${[1,2,3,4,5].map((number,index)=>`<li class="reveal" ${delay(index,.8)}>${icon('check',14)}<span>${say(`trStep${number}`)}</span></li>`).join('')}</ol>${note}`};
  const line=(key,agent,index,seconds,extra='')=>`<li class="reveal ${agent?'agent':'contact'}" ${delay(index,seconds)}><small>${agent?t(via==='call'?'trVoiceAgent':'trAgent'):esc(profile.contact)}</small><p>${say(key)}</p>${extra}</li>`;
  if(via==='whatsapp')return {title:t('trWhatsappTitle'),body:`${party('chat')}<ol class="carrier-talk">${line('trChat1',true,0,1.2)}${line('trChat2',false,1,1.2,`<span class="carrier-photo">${icon('file',20)}POD-${esc(request.deliveryRef)}-signed.jpg</span>`)}${line('trChat3',true,2,1.2)}</ol>${note}`};
  return {title:t('trCallTitle'),body:`${party('phone')}<ol class="carrier-talk">${[1,2,3,4,5,6,7].map((number,index)=>line(`trSay${number}`,number%2===1,index,1.3)).join('')}</ol>${note}`};
}

export function renderAttemptResult(row,ui) {
  const {t,esc,icon}=ui;
  const submitted=row.delivery==='confirmed';
  const lines=[t('trResultReceived'),replace(t('trResultAttached'),{invoice:row.id}),submitted?replace(t('trResultSubmitted'),{reference:row.portalRef}):replace(t('trResultHeld'),{customer:row.customer})];
  return `<ol class="portal-steps transport-result">${lines.map((line,index)=>`<li class="${index===2&&!submitted?'held':''}">${icon(index===2&&!submitted?'clock':'check',16)}<span>${esc(line)}</span></li>`).join('')}</ol>`;
}
