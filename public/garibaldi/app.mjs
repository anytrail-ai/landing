import { initialWorkflows, prepareAutomatedInvoices, automate, previewWorkflow, validWorkflowConfig, needsIntervention } from './workflow-model.mjs?v=20261217-2';
import { initialInvoices, TODAY, outstanding, age, needsAction, metrics, packetReady, completePacket, submitPacket, addEvent, creditSales, createDocumentRequest, submitContribution, reviewContribution, contributorView, validateContribution } from './model.mjs?v=20261217-2';
import { initialTransports, validTransportConfig, previewTransport, carrierFor, nextAttempt, missCall, receiveFromCarrier } from './transport-model.mjs?v=20261217-2';
import { renderTransportGrid, renderTransportDetail, renderAttempt, renderAttemptResult } from './transport-ui.mjs?v=20261217-2';
import { recordIntervention } from './performance-model.mjs?v=20261217-2';
import { renderAgentPerformance } from './performance-ui.mjs?v=20261217-2';
import { copy } from './copy.mjs?v=20261217-2';
import { pipelineStages, invoiceStage, pipelineSummary, sortInvoices } from './invoice-pipeline.mjs?v=20261217-2';
import { initialProcedures, renderProcedureGrid, renderProcedures, drawProcedureGraph } from './procedures.mjs?v=20261217-2';
import { renderCarrier, renderContributionReview } from './document-experience.mjs?v=20261217-2';

const app = document.querySelector('#app');
const overlay = document.querySelector('#overlay');
let rows = initialInvoices();
let workflows = initialWorkflows(rows);
let transports = initialTransports();
prepareAutomatedInvoices(rows,workflows,transports);
let locale = 'es';
let currency = 'CLP';
let page = 'invoices';
let filter = 'all';
let invoiceStageFilter = 'all';
let search = '';
let selected = null;
let tab = 'overview';
let modal = null;
let returnFocus = null;
let toastTimer;
let contributorMode = new URLSearchParams(window.location.search).get('experience') === 'carrier';
let carrierDraft = { file: null, submitter: '', delivered: '2026-12-10', note: '' };
let carrierError = '';
let procedures = initialProcedures();
let procedureCustomer = null;
let procedureStage = 'trigger';
let workflowDraft=null;
let workflowDirty=false;
let workflowView='flow';
let workflowRunId=null;
let workflowInvoiceId=null;
let procedureNoteDraft = '';
if (contributorMode) selected = 'INV-1058';
const snapshotDate = () => new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-MX', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' }).format(new Date(`${TODAY}T12:00:00Z`));
const t = key => (copy[locale][key] || copy.en[key] || key).replaceAll('{snapshot}',snapshotDate());
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const money = (n, cur = currency) => new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'es-CL', { style:'currency', currency:cur, currencyDisplay:'symbol', maximumFractionDigits:0 }).format(n);
const date = d => d ? new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-MX', { month:'short', day:'numeric', timeZone:'UTC' }).format(new Date(`${d}T12:00:00Z`)) : t('noPromise');
const icon = (name, size = 18) => {
  const paths = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart:'<path d="M3 3v18h18M7 14l4-5 4 3 6-8"/>',
    sync:'<path d="M20 7a8 8 0 0 0-14-2L3 8m0-5v5h5M4 17a8 8 0 0 0 14 2l3-3m0 5v-5h-5"/>',
    arrow:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m14 6-6 6 6 6M8 12h13"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    check:'<path d="m5 12 4 4L19 6"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    x:'<path d="m6 6 12 12M6 18 18 6"/>', send:'<path d="m22 2-7 20-4-9-9-4Z M22 2 11 13"/>',
    link:'<path d="M10 13a5 5 0 0 0 7 .2l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.2l-3 3a5 5 0 0 0 7 7l2-2"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    truck:'<path d="M14 18V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h2M9 18h6M19 18h2a1 1 0 0 0 1-1v-4l-3-4h-5"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"/>',
    chat:'<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5Z"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', book:'<path d="M12 6c-4-3-8-3-10-2v15c2-1 6-1 10 2 4-3 8-3 10-2V4c-2-1-6-1-10 2ZM12 6v15"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.file}</svg>`;
};
const pill = (text, tone = 'neutral') => `<span class="pill ${tone}"><span></span>${esc(text)}</span>`;
const tone = value => ['rejected','invalid','po_mismatch'].includes(value) ? 'red' : ['approved','synced','verified','done'].includes(value) ? 'green' : ['pending','in_review','review','returned','document_review','document_requested','missing','login','partial','promise_broken'].includes(value) ? 'amber' : 'neutral';
const issueText = r => r.automation && r.automation.status!=='exception' ? t('wfStatus_'+r.automation.status) : t(r.issue === 'waiting' ? 'waitingIssue' : r.issue);
const channel = r => t(r.channel);
const paymentText = r => t(({ partial:'partialStatus', scheduled:'scheduledStatus' })[r.payment] || r.payment);
const current = () => rows.find(r => r.id === selected);
const scoped = () => rows.filter(r => r.currency === currency);
const button = (label, action, extra = '', style = 'primary') => `<button class="btn ${style}" data-action="${action}" ${extra}>${label}</button>`;
const documentUi = () => ({ t, esc, icon, button, pill, date, locale });
const reasons = { document_requested:'requestedReason', document_review:'documentReviewReason', po_mismatch:'poReason', missing_receipt:'receiptReason', ready:'readyReason', no_date:'dateReason', promise_broken:'brokenReason', waiting:'waitingReason', scheduled:'scheduledReason', reconcile:'reconcileReason', partial:'partialReason', login:'loginReason', done:'doneReason' };

function render() {
  document.documentElement.lang = locale;
  if (contributorMode) {
    app.innerHTML = renderCarrier(contributorView(current()), carrierDraft, carrierError, documentUi());
    modal = null; renderModal(); return;
  }
  const m = metrics(rows, currency);
  const nav = [['invoices','file'],['workflows','sync'],['transport','truck'],['performance','chart']];
  app.innerHTML = `
    <aside class="sidebar" id="sidebar">
      <div class="workspace workspace-company"><img class="workspace-company-logo" src="./assets/garibaldi-logo.png" alt="Garibaldi Group"/><div><strong>${t('workspace')}</strong><small>${t('receivables')}</small></div></div>
      <nav aria-label="${t('navLabel')}">${nav.map(([key, glyph]) => `<button data-action="nav" data-page="${key}" class="nav-item ${page === key ? 'active' : ''}" ${page === key ? 'aria-current="page"' : ''}>${icon(glyph)}<span>${t(key)}</span></button>`).join('')}</nav>
      <div class="sidebar-bottom"><div class="language">${icon('globe')}<span>${t('language')}</span><button data-action="language" aria-label="${locale === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés'}">${locale === 'en' ? 'EN / ES' : 'ES / EN'}</button></div><button data-action="reset" class="reset">${icon('sync',14)} ${t('reset')}</button><div class="sidebar-footer"><div class="profile"><span class="avatar">JR</span><div><strong>${t('profileName')}</strong><small>${t('teamRole')}</small></div></div><a class="brand product-brand" href="#" data-action="nav" data-page="invoices" aria-label="Anytrail" title="Anytrail"><img src="./assets/anytrail-icon.png" alt=""/></a></div></div>
    </aside>
    <div class="shell"><header class="topbar"><div><button class="icon-btn mobile-menu" data-action="menu" aria-label="${t('mobileMenu')}">${icon('menu')}</button><span>${t('receivables')}</span><span class="slash">/</span><strong>${t(page)}</strong></div><div class="account-summary"><span class="avatar small">JR</span><span class="account-summary-copy"><strong>${t('profileName')}</strong><small>${t('teamRole')}</small></span></div></header>
    <main id="main">${selected ? renderInvoice(current()) : page === 'workflows' ? renderWorkflows() : page === 'transport' ? renderTransport() : page === 'performance' ? renderPerformance(m) : renderInvoices(m)}</main></div>`;
  renderModal();
  if (['workflows','transport'].includes(page) && !selected) requestAnimationFrame(drawProcedureGraph);
}
function pageHeader(title, subtitle) {
  return `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div><div class="heading-controls"><span>${t('snapshot')}</span><label class="currency"><span class="sr-only">${t('currency')}</span><select id="currency">${Object.keys(creditSales).map(c=>`<option ${currency===c?'selected':''}>${c}</option>`).join('')}</select></label></div></div>`;
}
const matchesInvoiceFilter = (r,view) => view==='all' || needsIntervention(r);
function renderInvoicePipeline(invoices) {
  return `<section class="invoice-pipeline" aria-label="${t('pipelineTitle')}"><header><div><h2>${t('pipelineTitle')}</h2><p>${t('pipelineHint')}</p></div><button class="pipeline-all ${invoiceStageFilter==='all'?'selected':''}" data-action="pipeline-stage" data-stage="all" aria-pressed="${invoiceStageFilter==='all'}">${t('pipelineAll')} <b>${invoices.filter(r=>outstanding(r)>0).length}</b></button></header>
    <ol class="invoice-pipeline-stages">${pipelineSummary(invoices,currency).map((stage,index)=>`<li><button class="invoice-pipeline-stage ${invoiceStageFilter===stage.id?'selected':''}" data-action="pipeline-stage" data-stage="${stage.id}" aria-pressed="${invoiceStageFilter===stage.id}" aria-label="${t(stage.label)}: ${stage.count} ${t(stage.count===1?'invoice':'count').toLowerCase()}" aria-describedby="pipeline-hint-${stage.id}"><span class="pipeline-stage-top"><span class="pipeline-number">${index+1}</span><span class="pipeline-count">${stage.count}<small>${t(stage.count===1?'invoice':'count').toLowerCase()}</small></span></span><strong>${t(stage.label)}</strong><span class="pipeline-stage-hint" id="pipeline-hint-${stage.id}">${t(stage.hint)}</span><span class="pipeline-value"><small>${t(stage.cash?'pipelineCash':'amount')}</small><b>${money(stage.amount)}</b></span></button></li>`).join('')}</ol></section>`;
}
function renderInvoices(m) {
  const portfolio=scoped().filter(r=>!search || `${r.id} ${r.customer} ${r.po}`.toLowerCase().includes(search.toLowerCase()));
  const stageRows=portfolio.filter(r=>invoiceStageFilter==='all' ? outstanding(r)>0 : invoiceStage(r)===invoiceStageFilter);
  const visible=sortInvoices(stageRows.filter(r=>matchesInvoiceFilter(r,filter)));
  return `${pageHeader(t('invoices'),t('subtitle'))}
    <section class="metrics" aria-label="${t('portfolio')}">${[['open',m.open],['overdue',m.overdue],['blocked',m.blocked]].map(([key,val]) => `<div><span>${t(key)} <small>${currency}</small></span><strong>${money(val)}</strong><div class="metric-line ${key}"></div></div>`).join('')}<button class="dso-metric" data-action="nav" data-page="performance"><span>${t('dso')}</span><strong>${m.dso.toFixed(1)} <small>${t('days')}</small></strong><em>${t('dsoHint')} ${icon('arrow',12)}</em></button></section>
    ${renderInvoicePipeline(portfolio)}
    <section class="queue-section"><div class="list-toolbar"><div class="tabs" aria-label="${t('statuses')}">${['all','action'].map(key => `<button data-action="filter" data-filter="${key}" class="${(filter === key) ? 'selected' : ''}">${t(key)} <span>${stageRows.filter(r => matchesInvoiceFilter(r,key)).length}</span></button>`).join('')}</div><label class="search">${icon('search',16)}<input id="search" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(search)}"></label></div>
    <div class="table-scroll"><table class="invoice-table"><thead><tr><th>${t('customer')}</th><th class="numeric" title="${t('invoiceSortHint')}">${t('amount')} ↓</th><th aria-sort="ascending" title="${t('invoiceSortHint')}">${t('due')} ↑</th><th>${t('blocker')}</th><th>${t('pipelineStage')}</th><th><span class="sr-only">${t('view')}</span></th></tr></thead><tbody>${visible.map(r => `<tr><td><button class="invoice-link" data-action="open" data-id="${r.id}"><span class="customer-symbol ${r.channel}">${r.customer.slice(0,1)}</span><span><strong>${r.customer}</strong><small>${r.id} <span>· ${channel(r)}</span></small></span></button></td><td class="numeric"><strong>${money(outstanding(r))}</strong>${r.paidAmount && outstanding(r) ? `<small>${t('total')} ${money(r.amount)}</small>` : ''}</td><td><span>${date(r.due)}</span><small class="${age(r) && outstanding(r) ? 'text-red' : ''}">${age(r) && outstanding(r) ? `${age(r)} ${t('days')} ${locale === 'en' ? 'overdue' : 'de atraso'}` : t(outstanding(r) ? 'current' : 'received')}</small></td><td><button class="issue-link ${tone(r.issue)}" data-action="open" data-id="${r.id}">${icon(['po_mismatch','missing_receipt','login'].includes(r.issue) ? 'alert' : r.issue === 'ready' ? 'send' : 'clock',15)}${issueText(r)}</button></td><td>${pill(t(pipelineStages.find(stage=>stage.id===invoiceStage(r)).label),pipelineStages.find(stage=>stage.id===invoiceStage(r)).tone)}${invoiceStage(r)==='collection' && r.promise?`<small class="${r.promise<TODAY?'text-red':''}">${t('promise')}: ${date(r.promise)}</small>`:''}</td><td><button class="icon-btn" data-action="open" data-id="${r.id}" aria-label="${t('view')} ${r.id}">${icon('arrow',17)}</button></td></tr>`).join('')}</tbody></table></div>${!visible.length ? `<div class="empty">${icon('search',28)}<p>${t('noResults')}</p>${button(t('clearInvoiceFilters'),'reset-invoice-filters','','secondary')}</div>` : ''}<footer class="table-footer"><span>${visible.length} ${t('count')} · ${currency}</span><span>${t('invoiceSortHint')}</span></footer></section>`;
}
function nextButton(r) {
  if(['waiting_documents','carrier_escalated'].includes(r.automation?.status) && r.transport)return button(t('trFollow'),'view-transport-run',`data-id="${r.id}"`,'secondary');
  if(r.automation && !r.automation.attention)return button(t('wfViewRun'),'view-workflow-run',`data-customer="${esc(r.customer)}" data-run="${r.automation.runId}"`,'secondary');
  if(r.automation?.status==='escalated')return button(t('wfReviewEscalation'),'draft');
  if (r.issue === 'done') return '';
  const map = { po_mismatch:['reviewRejection','documents'], missing_receipt:['requestDocument','request-document'], document_requested:['requestExample','carrier-view'], document_review:['reviewDocument','review-contribution'], ready:['reviewPacket','submit'], no_date:['requestDate','draft'], promise_broken:['followUp','draft'], waiting:['checkStatus','buyer'], scheduled:['checkStatus','buyer'], reconcile:['reconcileButton','clearing'], partial:['shortPay','short'], login:['access','login'] };
  const [label,action] = map[r.issue] || ['reviewPacket','submit'];
  return button(`${t(label)} ${icon('arrow',15)}`,action);
}
function renderInvoice(r) {
  return `<button class="back-link" data-action="back">${icon('back',16)}${t(page === 'invoices' ? 'back' : 'backPrevious')}</button><div class="case-heading"><div><div class="case-customer"><span class="customer-symbol ${r.channel}">${r.customer[0]}</span><span>${r.customer}</span><span class="faint">/</span><span>${r.id}</span></div><h1>${money(outstanding(r),r.currency)} <small>${r.currency}</small></h1><p>${t('contractual')} ${date(r.due)} <span>· ${t('owner')}: ${r.owner}</span></p></div><div class="sap-reference"><span class="sap-logo">SAP</span><div><small>${t('sapDocument')}</small><strong>${r.sapDoc} / ${r.companyCode}</strong></div></div></div>
    <div class="status-band">${[[t('delivery'),t(r.delivery),r.delivery],[t('buyer'),t(r.buyer),r.buyer],[t('payment'),paymentText(r),r.payment]].map(([label,value,status])=>`<div><small>${label}</small>${pill(value,tone(status))}</div>`).join('')}</div>
    <div class="case-layout"><section class="case-main"><div class="next-action ${r.automation&&!r.automation.attention?'neutral':tone(r.issue)}"><span class="next-icon">${icon(r.automation&&!r.automation.attention?'sync':r.issue === 'ready'?'send':r.issue === 'done'?'check':'alert',21)}</span><div><small>${t(r.automation&&!r.automation.attention?'wfAutomatic':'next')}</small><h2>${issueText(r)}</h2><p>${t(r.automation&&!r.automation.attention?'wfRunningInfo':r.automation?.status==='carrier_escalated'?'trEscalatedReason':r.issue === 'po_mismatch' && r.currency === 'USD' ? 'poReasonOther' : reasons[r.issue])}</p></div>${nextButton(r)}</div>
    <div class="tabs case-tabs">${['overview','activity'].map(key => `<button data-action="tab" data-tab="${key}" class="${tab === key ? 'selected' : ''}">${t(key)}</button>`).join('')}</div>
    ${tab === 'activity' ? renderActivity(r) : `${renderPacket(r)}<section class="content-section"><h2>${t('source')}</h2><p class="section-description">${t('sourceHint')}</p><dl class="facts"><div><dt>${t('raw')}</dt><dd>${esc(r.raw || t('none'))}</dd></div><div><dt>${t('lastChecked')}</dt><dd>${esc(r.checked)} UTC</dd></div><div><dt>${t('evidence')}</dt><dd>${r.portalRef ? `<button class="text-link" data-action="receipt">${icon('link',14)}${r.portalRef}</button>` : t('noEvidence')}</dd></div></dl></section>`}</section>
    <aside class="case-rail"><section><h2>${t('terms')}</h2><dl class="vertical-facts">${[[t('issued'),date(r.issued)],[t('contractual'),date(r.due)],[t('promise'),date(r.promise)],[t('total'),money(r.amount,r.currency)],[t('applied'),r.paidAmount ? money(r.paidAmount,r.currency) : t('noPayment')],[t('channel'),channel(r)],[t('po'),r.po]].map(([key,val])=>`<div><dt>${key}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl></section>${r.buyer === 'approved' && !['paid','partial'].includes(r.payment) ? `<section>${button(t('recordPromise'),'promise','','secondary full')}</section>` : ''}${r.cutoff ? `<section class="cutoff"><h2>${icon('clock',16)} ${t('cutoff')}</h2><p>${t('cutoffValue')}</p></section>` : ''}<section class="playbook-mini"><h2>${icon('book',16)} ${t('playbook')}</h2><p>${t('version')}</p><p>${t('procurement')}</p>${button(t('processViewPolicy'),'view-procedure',`data-customer="${esc(r.customer)}"`,'secondary full')}</section></aside></div>`;
}
function renderPacket(r) {
  const complete = r.docs.filter(d=>d.status === 'verified').length;
  const request = r.documentRequest;
  const carrierConfig = transports[carrierFor(r)]?.config;
  const route = carrierConfig?.portal ? 'portal' : carrierConfig?.channel;
  const linkSent = request && request.state!=='draft' && (route==='email' || r.transport?.attention);
  const externalPending = r.docs.some(d=>d.source==='carrier' && d.status!=='verified');
  return `<section class="content-section packet"><div class="section-heading"><div><h2>${t('packet')}</h2><p class="section-description">${t('ownershipText')}</p></div><span class="packet-count">${complete}/${r.docs.length} ${t('complete')}</span></div>
    <div class="packet-progress"><span style="width:${complete/r.docs.length*100}%"></span></div>
    <div class="document-list">${r.docs.map((d,i)=>`<div class="document-row"><span class="document-icon ${tone(d.status)}">${icon(d.status === 'verified' ? 'file' : 'alert',20)}</span><div><strong>${t(d.kind)}</strong><small>${esc(d.name || '—')}</small><span class="document-origin ${d.source}">${icon(d.source==='sap' ? 'sync' : d.source==='carrier' ? 'users' : 'file',12)}${t(d.source==='sap'?'sapSource':d.source==='carrier'?'carrierSource':'internalSource')}<span>${d.source==='carrier' ? esc(d.uploadedBy || d.owner) : esc(d.sourceAt)}</span></span></div>${pill(t(d.status==='review'?'underReview':d.status),tone(d.status))}<button class="icon-btn" data-action="preview" data-index="${i}" aria-label="${t('preview')}: ${t(d.kind)}" ${d.status === 'missing' ? 'disabled' : ''}>${icon('arrow',16)}</button></div>`).join('')}</div>
    ${request ? `<div class="carrier-request-summary"><div><strong>${t('carrierRequestState')}</strong><p>${request.company}</p><small>${t('trVia')}: ${t(`trRoute_${route}`)}</small><small>${t('requestDue')} ${date(request.due)}</small></div>${pill(t(request.state==='draft'?'draftRequest':request.state==='review'?'underReview':request.state),request.state==='accepted'?'green':'amber')}<div>${request.state==='draft'&&!r.automation?button(t('requestDocument'),'request-document','','secondary'):request.state==='review'&&(!r.automation||r.automation.attention)?button(t('reviewDocument'),'review-contribution','','primary'):''}${linkSent?button(t('requestExample'),'carrier-view','','secondary'):''}</div></div>`:''}
    <div class="packet-actions">${!packetReady(r) && !externalPending ? `${button(t(r.issue === 'po_mismatch' ? 'replace' : 'attach'),'complete','','secondary')}<label class="file-button">${t('upload')}<input type="file" id="document-upload" accept=".pdf,.xml,.png,.jpg,.jpeg"/></label>`:''}</div>
    ${r.docs.some(d=>d.kind==='tax_invoice')?`<p class="helper">${t('taxExample')}</p>`:''}${r.docs.some(d=>d.status==='review' && d.source!=='carrier') ? button(t('verifyFile'),'verify-file','','secondary') : ''}</section>`;
}
function renderActivity(r) {
  return `<section class="content-section"><h2>${t('eventTitle')}</h2><p class="section-description">${t('eventText')}</p><ol class="timeline">${[...r.events,{key:'observed',detail:r.raw || t('none'),at:'09:12'},{key:'imported',detail:t('importedDetail'),at:date(r.issued)}].map(e=>`<li><span class="timeline-dot"></span><div><strong>${t(e.key)}</strong><p>${esc(e.detail)}</p></div><time>${e.at}</time></li>`).join('')}</ol></section>`;
}
function renderWorkflows() {
  const customers=[...new Set(rows.map(r=>r.customer))];
  if(!customers.includes(procedureCustomer))procedureCustomer=null;
  if(!procedureCustomer)return renderProcedureGrid(rows,procedures,documentUi(),workflows);
  if(!workflowDraft)workflowDraft=structuredClone(workflows[procedureCustomer].config);
  return renderProcedures(rows,procedures,procedureCustomer,procedureStage,procedureNoteDraft,documentUi(),flowView());
}
// Customer and transport workflows share the selected name, draft, tabs and runs.
const flows = () => page==='transport'?transports:workflows;
const flowRows = () => rows.filter(row=>(page==='transport'?carrierFor(row):row.customer)===procedureCustomer);
const flowView = () => ({workflow:flows()[procedureCustomer],draft:workflowDraft,dirty:workflowDirty,view:workflowView,runId:workflowRunId,invoiceId:workflowInvoiceId});
function renderTransport() {
  if(!transports[procedureCustomer])return renderTransportGrid(rows,transports,documentUi());
  if(!workflowDraft)workflowDraft=structuredClone(transports[procedureCustomer].config);
  return renderTransportDetail(rows,transports,procedureCustomer,procedureStage,procedureNoteDraft,documentUi(),flowView());
}
function renderPerformance(m) {
  const bins = [
    [t('current'),r=>age(r)===0],['1–15 '+t('days'),r=>age(r)>0&&age(r)<=15],['16–30 '+t('days'),r=>age(r)>15&&age(r)<=30],[t('over30'),r=>age(r)>30],
  ].map(([name,test])=>({name,value:scoped().filter(test).reduce((s,r)=>s+outstanding(r),0)}));
  return `${pageHeader(t('perfTitle'),t('perfSub'))}${renderAgentPerformance(rows,currency,{t,esc,money,locale})}<div class="analytics-grid"><section class="content-section"><h2>${t('aging')} <small>${currency}</small></h2><div class="aging-bars">${bins.map(b=>`<div><span>${b.name}</span><div><span style="width:${m.open ? b.value/m.open*100 : 0}%"></span></div><strong>${money(b.value)}</strong></div>`).join('')}</div></section><section class="dso-explainer"><span>${t('dso')}</span><strong>${m.dso.toFixed(1)} <small>${t('days')}</small></strong><h2>${t('methodology')}</h2><p>${t('methodologyText')}</p><dl class="facts"><div><dt>${t('open')}</dt><dd>${money(m.open)}</dd></div><div><dt>${t('creditSales')}</dt><dd>${money(creditSales[currency])}</dd></div></dl><code>${money(m.open)} / ${money(creditSales[currency])} × 90 = ${m.dso.toFixed(1)}</code></section></div>`;
}
function modalShell(title, body, footer = '', wide = false) {
  return `<div class="modal-backdrop"><section class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1"><header><h2 id="dialog-title">${title}</h2><button class="icon-btn" data-action="close" aria-label="${t('closeDialog')}">${icon('x',20)}</button></header><div class="modal-body">${body}</div>${footer ? `<footer>${footer}</footer>` : ''}</section></div>`;
}
function renderModal() {
  document.body.classList.toggle('modal-open',!!modal);
  app.inert=!!modal;
  const r=modal?.rowId ? rows.find(row=>row.id===modal.rowId) : current();
  if (!modal || !r) { overlay.innerHTML=''; return; }
  let html='';
  const cancel=button(t('cancel'),'close','','secondary');
  if (modal.type === 'transport-attempt') {
    const attempt=renderAttempt(r,transports[carrierFor(r)],modal.via,documentUi());
    html=modalShell(attempt.title,attempt.body,`${modal.via==='call'?button(t('trMiss'),'transport-miss','','secondary'):cancel}${button(t('trReceive'),'transport-receive')}`,true);
  } else if (modal.type === 'transport-result') {
    html=modalShell(t('trResultTitle'),renderAttemptResult(r,documentUi()),`${button(t('trSeeRun'),'view-transport-run',`data-id="${r.id}"`,'secondary')}${button(t('trSeeInvoice'),'open',`data-id="${r.id}"`)}`);
  } else if (modal.type === 'request-document') {
    const q = r.documentRequest;
    html=modalShell(t('requestTitle'),`<p>${t('requestIntro')}</p><dl class="facts"><div><dt>${t('responsible')}</dt><dd>${q.company}</dd></div><div><dt>${t('deliveryReference')}</dt><dd>${q.deliveryRef} / ${q.shipment}</dd></div></dl><label class="form-label">${t('requestRecipient')}<input id="request-recipient" type="email" value="${esc(q.recipient)}" required></label><label class="form-label">${t('requestDue')}<input id="request-due" type="date" value="${q.due}" required></label><p class="request-instructions">${t('requestInstructions')}</p><p class="demo-note">${t('requestNote')}</p>`,`${cancel}${button(t('createRequest'),'confirm-request')}`);
  } else if (modal.type === 'review-contribution') {
    html=modalShell(t('reviewUploadTitle'),renderContributionReview(r,documentUi()),`${button(t('requestReplacement'),'return-contribution','','secondary')}${button(t('acceptReceipt'),'accept-contribution')}`);
  } else if (modal.type === 'submit') {
    html=modalShell(t('reviewTitle'),`<div class="destination"><span class="channel-icon">${icon(r.channel==='email'?'send':'globe',23)}</span><div><small>${t('recipient')}</small><strong>${r.channel==='email' ? `ap@${r.customer.split(' ')[0].toLowerCase()}.example` : channel(r)}</strong><span>${r.customer}</span></div></div>${r.channel==='email' ? `<label class="form-label">${t('subject')}<input id="email-subject" value="${r.id} — ${t('subjectText')}"></label><label class="form-label">${t('message')}<textarea id="email-message" rows="4">${t('draft')}</textarea></label>` : `<dl class="facts"><div><dt>${t('po')}</dt><dd>${r.po}</dd></div><div><dt>${t('sapDocument')}</dt><dd>${r.sapDoc}</dd></div></dl>`}<h3>${t('attachments')}</h3><div class="attachment-list">${r.docs.map(d=>`<div>${icon('file',16)}<span>${esc(d.name)}</span>${icon('check',15)}</div>`).join('')}</div><p class="demo-note">${t('submissionNote')}</p>${!packetReady(r)?`<p class="error-note">${t('packetBlocked')}</p>`:''}`,`${cancel}${button(t('sendDemo'),'confirm-submit',!packetReady(r)?'disabled':'')}`);
  } else if (modal.type==='preview') {
    const d=r.docs[modal.index];
    html=modalShell(t('samplePreview'),`<p class="helper">${t('previewNote')}</p><div class="paper"><div class="paper-brand"><img class="paper-company-logo" src="./assets/garibaldi-logo.png" alt="Garibaldi Group"/>${t('workspace')}</div><h2>${t(d.kind)}</h2><p>${esc(d.name)}</p><hr><dl class="facts"><div><dt>${t('invoice')}</dt><dd>${r.id}</dd></div><div><dt>${t('customer')}</dt><dd>${r.customer}</dd></div><div><dt>${t('po')}</dt><dd>${r.po}</dd></div><div><dt>${t('total')}</dt><dd>${money(r.amount,r.currency)}</dd></div></dl><div class="paper-lines"></div><div class="paper-stamp">${t(d.status==='review'?'underReview':d.status)}</div></div>`,button(t('close'),'close','','secondary'));
  } else if(modal.type==='receipt') {
    html=modalShell(t('receiptTitle'),`<div class="receipt-check">${icon('check',30)}</div><p>${t('receiptText')}</p><dl class="facts"><div><dt>${t('reference')}</dt><dd>${r.portalRef}</dd></div><div><dt>${t('channel')}</dt><dd>${channel(r)}</dd></div><div><dt>${t('status')}</dt><dd>${t(r.buyer)}</dd></div></dl><p class="helper">${t('demoReceipt')}</p>`,button(t('close'),'close'));
  } else if(modal.type==='buyer') {
    html=modalShell(t('checkStatus'),`<p>${t('buyerNote')}</p><dl class="facts"><div><dt>${t('raw')}</dt><dd>${esc(r.raw || '—')}</dd></div><div><dt>${t('buyer')}</dt><dd>${t(r.buyer)}</dd></div><div><dt>${t('payment')}</dt><dd>${paymentText(r)}</dd></div></dl>`,`${cancel}${r.buyer!=='approved'?button(t('approveDemo'),'confirm-buyer'):button(t('requestDate'),'draft')}`);
  } else if(modal.type==='login') {
    html=modalShell(t('loginTitle'),`<p>${t('loginText')}</p><div class="destination">${icon('globe',24)}<div><strong>${channel(r)}</strong><span>${r.customer}</span></div></div>`,`${cancel}${button(t('resume'),'confirm-login')}`);
  } else if(modal.type==='clearing') {
    html=modalShell(t('clearingTitle'),`<p>${t('clearingText')}</p><dl class="facts"><div><dt>${t('total')}</dt><dd>${money(r.amount,r.currency)}</dd></div><div><dt>${t('applied')}</dt><dd>${money(r.paidAmount||0,r.currency)}</dd></div><div><dt>${t('amount')}</dt><dd>${money(outstanding(r),r.currency)}</dd></div></dl>`,`${cancel}${button(t('confirmClearing'),'confirm-clearing')}`);
  } else if(modal.type==='short') {
    html=modalShell(t('shortTitle'),`<p>${t('shortText')}</p><dl class="facts"><div><dt>${t('total')}</dt><dd>${money(r.amount,r.currency)}</dd></div><div><dt>${t('applied')}</dt><dd>${money(r.paidAmount,r.currency)}</dd></div><div><dt>${t('amount')}</dt><dd>${money(outstanding(r),r.currency)}</dd></div></dl>`,`${cancel}${button(t('requestRemittance'),'draft')}`);
  } else if(modal.type==='promise') {
    html=modalShell(t('promiseTitle'),`<p>${t('promiseText')}</p><label class="form-label">${t('promise')}<input type="date" id="promise-date" value="${r.promise || '2026-12-18'}" required></label><p class="demo-note">${t('financialText')}</p>`,`${cancel}${button(t('recordPromise'),'confirm-promise')}`);
  } else if(modal.type==='draft') {
    html=modalShell(t('draftTitle'),`<div class="destination">${icon('send',22)}<div><strong>ap@${r.customer.split(' ')[0].toLowerCase()}.example</strong><span>${r.id} · ${r.customer}</span></div></div><label class="form-label">${t('message')}<textarea rows="5">${t(r.issue==='partial'?'remittanceDraft':'draftText')}</textarea></label><p class="demo-note">${t('draftReviewNote')}</p>`,`${cancel}${button(t('keepDraft'),'confirm-draft')}`);
  }
  overlay.innerHTML=html;
  if (!overlay.contains(document.activeElement)) overlay.querySelector('.modal')?.focus();
}
function notify(text) {
  const toast=document.querySelector('#toast'); toast.textContent=text; toast.classList.add('visible');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('visible'),4500);
}
function openModal(type,index,extra) { returnFocus=document.activeElement; modal={type,index,...extra}; renderModal(); overlay.querySelector('.modal')?.focus(); }
function submitCarrierForm() {
  carrierError=validateContribution(carrierDraft.file,carrierDraft.submitter,carrierDraft.delivered) || '';
  if (!carrierError && submitContribution(current(),carrierDraft)) {
    if(carrierDraft.sample)current().docs.find(doc=>doc.kind==='receipt').validation={signature:true,delivery:true,reference:true};
    automate(current(),workflows,transports);
    carrierDraft={file:null,submitter:'',delivered:'2026-12-10',note:''};
  }
  render();
}
function selectWorkflow(customer) {
  procedureCustomer=customer;procedureStage='trigger';procedureNoteDraft='';workflowDraft=structuredClone(flows()[customer].config);workflowDirty=false;workflowView='flow';workflowRunId=null;workflowInvoiceId=flowRows()[0]?.id;
}
const workflowOptions=['invoice','delivery','ariba','coupa','email','whatsapp','call','logistics','manager','cfo'];
function updateWorkflowField(input) {
  workflowDraft[input.dataset.workflowField]=input.type==='checkbox'?input.checked:input.type==='number'?(input.value===''?NaN:Number(input.value)):workflowOptions.find(option=>option===input.value);
  workflowDirty=true;
  document.querySelector('[data-action="workflow-save"]').disabled=false;
  document.querySelector('.workflow-dirty').hidden=false;
  document.querySelectorAll('[data-action="workflow-test"]').forEach(button=>button.disabled=true);
}
function saveWorkflow() {
  const form=document.querySelector('#workflow-config-form');
  if(form&&!form.reportValidity())return;
  const transport=page==='transport',flow=flows()[procedureCustomer];
  if(!(transport?validTransportConfig:validWorkflowConfig)(workflowDraft)){notify(t(transport?'trInvalid':'wfInvalid'));return;}
  flow.config=structuredClone(workflowDraft);flow.version++;workflowDirty=false;render();notify(t('wfSaved'));
}
function saveProcedureNote() {
  const note=procedureNoteDraft.trim();
  if(!note){document.querySelector('#procedure-note')?.focus();return;}
  (page==='transport'?transports[procedureCustomer].profile:procedures[procedureCustomer]).notes.push(note.slice(0,1000));procedureNoteDraft='';render();notify(t('processNoteSaved'));
}
function openTransport(carrier,rowId) {
  page='transport';selected=null;modal=null;selectWorkflow(carrier);
  if(rowId){workflowView='runs';workflowInvoiceId=rowId;workflowRunId=transports[carrier].runs.find(run=>run.invoiceId===rowId)?.id||null;}
  render();window.scrollTo(0,0);
}
function closeModal() { modal=null; renderModal(); if(returnFocus?.isConnected) returnFocus.focus(); }
document.addEventListener('click',event=>{
  const el=event.target.closest('[data-action]'); if(!el || el.disabled) return;
  const action=el.dataset.action;
  if (el.dataset.id && ['request-document','review-contribution','carrier-view'].includes(action)) selected=el.dataset.id;
  const r=current();
  recordIntervention(r,action);
  if(action==='procedure-customer') {selectWorkflow(el.dataset.customer);render();window.scrollTo(0,0);}
  else if(action==='procedure-back') {procedureCustomer=null;workflowDraft=null;workflowDirty=false;procedureNoteDraft='';render();window.scrollTo(0,0);}
  else if(action==='procedure-stage') {procedureStage=el.dataset.stage;render();}
  else if(action==='procedure-save-note') {event.preventDefault();saveProcedureNote();}
  else if(action==='view-procedure' || action==='view-workflow-run') {page='workflows';selectWorkflow(el.dataset.customer);if(action==='view-workflow-run'){workflowView='runs';workflowRunId=el.dataset.run;workflowInvoiceId=workflows[procedureCustomer].runs.find(run=>run.id===workflowRunId)?.invoiceId||workflowInvoiceId;}selected=null;render();window.scrollTo(0,0);}
  else if(action==='workflow-save') saveWorkflow();
  else if(action==='workflow-view') {workflowView=el.dataset.view;render();}
  else if(action==='workflow-run') {workflowRunId=el.dataset.run;render();}
  else if(action==='workflow-toggle') {const flow=flows()[procedureCustomer];flow.enabled=!flow.enabled;flowRows().forEach(row=>automate(row,workflows,transports));render();}
  else if(action==='workflow-test') {const flow=flows()[procedureCustomer];const run=(page==='transport'?previewTransport:previewWorkflow)(rows.find(row=>row.id===workflowInvoiceId),flow);flow.runs.unshift(run);workflowRunId=run.id;workflowView='runs';render();}
  else if(action==='view-transport') openTransport(el.dataset.carrier);
  else if(action==='view-transport-run') openTransport(carrierFor(rows.find(row=>row.id===el.dataset.id)),el.dataset.id);
  else if(action==='transport-attempt') {const row=rows.find(row=>row.id===el.dataset.id);openModal('transport-attempt',undefined,{rowId:row.id,via:nextAttempt(row,transports[carrierFor(row)])});}
  else if(action==='transport-receive' || action==='transport-miss') {
    const row=rows.find(row=>row.id===modal.rowId),flow=transports[carrierFor(row)],receive=action==='transport-receive';
    if(receive?receiveFromCarrier(row,flow,modal.via):missCall(row,flow)) {
      automate(row,workflows,transports);
      modal=receive?{type:'transport-result',rowId:row.id}:null;render();
      if(!receive)notify(t(row.transport.attention?'trExhausted':'trMissed'));
    }
  }
  else if(action==='return-ar') { contributorMode=false;page='invoices';selected=r.id;render();window.scrollTo(0,0); }
  else if(action==='carrier-view') { contributorMode=true;modal=null;carrierError='';render();window.scrollTo(0,0); }
  else if(action==='sample-carrier-file') { carrierDraft.file={name:`POD-${r.documentRequest.deliveryRef}-signed.pdf`,size:245000};carrierDraft.sample=true;carrierError='';render(); }
  else if(action==='submit-carrier') { event.preventDefault();submitCarrierForm(); }
  else if(action==='confirm-request') {
    const recipient=overlay.querySelector('#request-recipient'), due=overlay.querySelector('#request-due');
    if(recipient.reportValidity() && due.reportValidity() && createDocumentRequest(r,recipient.value)) {r.documentRequest.due=due.value;modal=null;render();notify(t('requestCreated'));}
  }
  else if(action==='accept-contribution' || action==='return-contribution') {
    const accept=action==='accept-contribution';
    const feedback=overlay.querySelector('#replacement-reason').value;
    const checked=[...overlay.querySelectorAll('.receipt-checklist input')].every(input=>input.checked);
    const error=accept&&!checked?'checklistRequired':!accept&&!feedback.trim()?'correctionRequired':'';
    if(error){const line=overlay.querySelector('#review-error');line.hidden=false;line.textContent=t(error);return;}
    if(reviewContribution(r,accept,feedback)){automate(r,workflows,transports);modal=null;render();notify(t(accept?'receiptAccepted':'receiptReturned'));}
  }
  else if(action==='nav') { event.preventDefault(); page=el.dataset.page; selected=null; search=''; modal=null; if(['workflows','transport'].includes(page)){procedureCustomer=null;procedureStage='trigger';procedureNoteDraft='';workflowDraft=null;workflowDirty=false;} render(); window.scrollTo(0,0); }
  else if(action==='menu') document.querySelector('#sidebar').classList.toggle('mobile-open');
  else if(action==='language') { locale=locale==='en'?'es':'en';render(); }
  else if(action==='reset') { rows=initialInvoices();workflows=initialWorkflows(rows);transports=initialTransports();prepareAutomatedInvoices(rows,workflows,transports);procedures=initialProcedures();procedureCustomer=null;procedureStage='trigger';procedureNoteDraft='';workflowDraft=null;workflowDirty=false;selected=null;page='invoices';contributorMode=false;filter='all';invoiceStageFilter='all';search='';modal=null;carrierDraft={file:null,submitter:'',delivered:'2026-12-10',note:''};render();notify(t('resetDone')); }
  else if(action==='pipeline-stage') {invoiceStageFilter=el.dataset.stage;filter='all';render();}
  else if(action==='reset-invoice-filters') {invoiceStageFilter='all';filter='all';search='';render();}
  else if(action==='filter') { filter=el.dataset.filter;render(); }
  else if(action==='clear') { search='';render(); }
  else if(action==='open') { modal=null;selected=el.dataset.id;tab='overview';render();window.scrollTo(0,0); }
  else if(action==='back') { selected=null;render(); }
  else if(action==='tab') { tab=el.dataset.tab;render(); }
  else if(action==='close') closeModal();
  else if(action==='documents') { tab='overview';render();document.querySelector('.packet')?.scrollIntoView({behavior:'smooth',block:'center'}); }
  else if(action==='complete') { completePacket(r);automate(r,workflows,transports);render();notify(t('wfAutoResumed')); }
  else if(action==='verify-file') { r.docs.forEach(d=>{if(d.status==='review' && d.source!=='carrier')d.status='verified';});if(packetReady(r))r.issue='ready';addEvent(r,'documents_verified');render();notify(t('docDone')); }
  else if(action==='confirm-submit') { const subject=overlay.querySelector('#email-subject')?.value;const message=overlay.querySelector('#email-message')?.value;if(submitPacket(r)){if(subject)r.events[0].detail+=` · ${subject} · ${message}`;modal={type:'receipt'};render();} }
  else if(action==='confirm-buyer') { r.buyer='approved';r.issue='no_date';r.raw=locale==='es'?'Aprobada para pago':'Approved';r.sap='synced';addEvent(r,'buyer_approved');modal=null;render();notify(t('approvedToast')); }
  else if(action==='confirm-login') { r.issue='waiting';r.checked=`${TODAY} 09:42`;addEvent(r,'access_resumed');modal=null;render(); }
  else if(action==='confirm-clearing') { if(r.paidAmount===r.amount){r.issue='done';r.payment='paid';r.sap='synced';addEvent(r,'payment_reconciled');modal=null;render();} }
  else if(action==='confirm-promise') { const input=document.querySelector('#promise-date');if(input.reportValidity()){r.promise=input.value;r.payment='scheduled';r.issue=input.value<TODAY?'promise_broken':'scheduled';r.sap='synced';addEvent(r,'promise_recorded',input.value);modal=null;render();notify(t('promiseSaved'));} }
  else if(action==='confirm-draft') { addEvent(r,'reminder_drafted',overlay.querySelector('textarea').value);modal=null;render();notify(t('draftToast')); }
  else if(['submit','receipt','buyer','login','short','clearing','draft','preview','promise','request-document','review-contribution'].includes(action)) openModal(action,Number(el.dataset.index));
});
document.addEventListener('submit',event=>{if(event.target.id==='workflow-config-form'){event.preventDefault();saveWorkflow();return;}if(event.target.id==='procedure-note-form'){event.preventDefault();saveProcedureNote();return;}if(event.target.id==='carrier-form'){event.preventDefault();submitCarrierForm();}});
document.addEventListener('input',event=>{
  if(event.target.dataset.workflowField)updateWorkflowField(event.target);
  if(event.target.id==='procedure-note')procedureNoteDraft=event.target.value;
  if(event.target.id==='carrier-name') carrierDraft.submitter=event.target.value;
  if(event.target.id==='carrier-note') carrierDraft.note=event.target.value;
  if(event.target.id==='carrier-delivered') carrierDraft.delivered=event.target.value;
  if(event.target.id==='search') { const input=event.target; const pos=input.selectionStart;search=input.value;render();const next=document.querySelector('#search');next.focus();next.setSelectionRange(pos,pos); }
});
document.addEventListener('change',event=>{
  if(event.target.dataset.workflowField)updateWorkflowField(event.target);
  if(event.target.id==='workflow-test-invoice')workflowInvoiceId=event.target.value;
  if(event.target.id==='carrier-file' && event.target.files[0]) { const file=event.target.files[0];carrierDraft.file={name:file.name,size:file.size};carrierDraft.sample=false;carrierError='';render(); }
  if(event.target.id==='carrier-delivered') carrierDraft.delivered=event.target.value;
  if(event.target.id==='currency') {currency=Object.keys(creditSales).find(c=>c===event.target.value)||currency;selected=null;render();}
  if(event.target.id==='document-upload' && event.target.files[0]) {
    const r=current();const file=event.target.files[0];const d=r.docs.find(d=>d.status!=='verified' && d.source!=='carrier');
    if(d){d.name=file.name;d.status='review';addEvent(r,'file_added',file.name);render();notify(t('fileDone'));}
  }
});
// Follow a call or chat as each line appears.
overlay.addEventListener('animationstart',event=>{if(event.target.matches('.carrier-talk .reveal'))event.target.scrollIntoView({block:'nearest',behavior:'smooth'});});
window.addEventListener('resize',drawProcedureGraph);
document.fonts?.ready.then(drawProcedureGraph);
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && modal) closeModal();
  if(event.key==='Tab' && modal) {
    const focusable=[...overlay.querySelectorAll('button:not([disabled]),input,textarea,select,[tabindex="0"]')];
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey && (document.activeElement===first || document.activeElement.classList.contains('modal'))){event.preventDefault();last?.focus();}
    else if(!event.shiftKey && (document.activeElement===last || document.activeElement.classList.contains('modal'))){event.preventDefault();first?.focus();}
  }
});
render();
