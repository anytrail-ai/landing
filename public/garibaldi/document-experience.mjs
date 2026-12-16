import { TODAY } from './model.mjs?v=20261216-10';

const requestStatusKey = state => ({ draft: 'draftRequest', review: 'underReview', accepted: 'accepted', returned: 'returned', requested: 'requested' })[state];

export function renderCarrier(q, draft, error, ui) {
  const { t, esc, button, pill, date, icon } = ui;
  const complete = ['review', 'accepted'].includes(q.state);
  const returned = q.state === 'returned';
  return `<div class="carrier-preview-bar"><span>${t('carrierDemo')}</span><button data-action="return-ar">${t('returnAR')} ${icon('arrow',14)}</button></div>
    <div class="carrier-shell"><header class="carrier-header"><div><img class="carrier-brand-logo" src="./assets/anytrail-icon.png" alt="Anytrail"/><span class="carrier-account"><img class="carrier-company-logo" src="./assets/garibaldi-logo.png" alt="Garibaldi Group"/>${t('workspace')}</span></div><button class="btn secondary" data-action="language">${ui.locale === 'en' ? 'Español' : 'English'}</button></header>
    <main class="carrier-main"><div class="carrier-identity">${q.company} · ${q.id}</div><h1>${t(complete ? q.state === 'accepted' ? 'acceptedTitle' : 'receivedTitle' : returned ? 'returnedTitle' : 'carrierPageTitle')}</h1><p class="carrier-subtitle">${t(complete ? q.state === 'accepted' ? 'acceptedCopy' : 'receivedCopy' : returned ? 'returnedCopy' : 'carrierPageSubtitle')}</p>
      <section class="shipment-summary"><div><small>${t('deliveryReference')}</small><strong>${q.deliveryRef}</strong></div><div><small>${t('shipment')}</small><strong>${q.shipment}</strong></div><div><small>${t('destination')}</small><strong>${q.destination}</strong></div><div><small>${t('requestDue')}</small><strong>${date(q.due)}</strong></div></section>
      ${returned ? `<section class="correction-note"><h2>${t('replacementReason')}</h2><p>${esc(q.feedback)}</p></section>` : ''}
      ${complete ? `<section class="carrier-confirmation"><span class="confirmation-icon">${icon(q.state === 'accepted' ? 'check' : 'clock',25)}</span><div>${pill(t(q.state === 'accepted' ? 'carrierAcceptedState' : 'carrierReviewState'),q.state === 'accepted' ? 'green' : 'amber')}<h2>${esc(q.document.name)}</h2><p>${t('documentVersion')} ${q.document.versions.at(-1)?.number || 1} · ${q.document.versions.at(-1)?.at || ''}</p></div></section>` : q.state === 'draft' ? `<p>${t('carrierDraftWarning')}</p>` : `<form id="carrier-form" novalidate><section class="carrier-upload"><h2>${t('requestedDocument')}: ${t('receipt')}</h2><p>${t('requestInstructions')}</p><label class="carrier-dropzone">${icon('file',28)}<strong>${esc(draft.file?.name || t('chooseReceipt'))}</strong><span>${draft.file ? t('readyToUpload') : 'PDF / JPG / PNG'}</span><input id="carrier-file" type="file" accept="application/pdf,image/jpeg,image/png" aria-label="${t('chooseReceipt')}"/></label><p class="helper">${t('fileHelp')}</p>${button(t('sampleReceipt'),'sample-carrier-file','type="button"','secondary')}</section>
        <div class="carrier-fields"><label class="form-label">${t('submitterName')}<input id="carrier-name" autocomplete="name" maxlength="100" value="${esc(draft.submitter)}" required></label><label class="form-label">${t('deliveredOn')}<input id="carrier-delivered" type="date" value="${esc(draft.delivered)}" max="${TODAY}" required></label></div>
        <label class="form-label">${t('carrierNote')}<textarea id="carrier-note" rows="3" maxlength="1000" placeholder="${t('carrierNotePlaceholder')}">${esc(draft.note)}</textarea></label>
        <p id="carrier-error" class="contribution-error" role="alert" ${error ? '' : 'hidden'}>${error ? t(error) : ''}</p>
        ${button(t('submitReceipt'),'submit-carrier','type="submit"','primary carrier-submit')}</form>`}
      ${q.document.versions.length ? `<section class="carrier-history"><h2>${t('uploadHistory')}</h2>${q.document.versions.slice().reverse().map(v => `<div><span>${icon('file',16)}<strong>${esc(v.name)}</strong><small>v${v.number} · ${esc(v.submitter)}</small></span>${pill(t(v.status === 'verified' ? 'accepted' : v.status === 'review' ? 'underReview' : v.status), v.status === 'verified' ? 'green' : 'amber')}${v.feedback ? `<p>${esc(v.feedback)}</p>` : ''}</div>`).join('')}</section>` : ''}
      <footer class="carrier-help"><span>${t('carrierHelp')} <a href="mailto:${q.contactEmail}">${q.contact} · ${q.contactEmail}</a></span><small>${t('carrierScope')}</small></footer></main></div>`;
}

export function renderContributionReview(r, ui) {
  const { t, esc, date, icon } = ui;
  const q = r.documentRequest;
  const d = r.docs.find(d => d.kind === 'receipt');
  const v = d.versions.at(-1);
  return `<p>${t('reviewUploadIntro')}</p><div class="review-attachment">${icon('file',25)}<div><strong>${esc(d.name)}</strong><small>${q.company} / ${esc(v.submitter)} · v${v.number}</small></div></div><dl class="facts"><div><dt>${t('deliveryReference')}</dt><dd>${q.deliveryRef}</dd></div><div><dt>${t('deliveredOn')}</dt><dd>${date(v.delivered)}</dd></div>${v.note ? `<div><dt>${t('carrierNote')}</dt><dd>${esc(v.note)}</dd></div>` : ''}</dl><p class="helper">${t('reviewFileDemo')}</p>
    <div class="receipt-sample"><small>${t('sampleReceiptLabel')}</small><h3>${t('receipt')}</h3><div><span>${t('deliveryReference')}</span><b>${q.deliveryRef}</b></div><div><span>${t('destination')}</span><b>${q.destination}</b></div><div><span>${t('deliveredOn')}</span><b>${date(v.delivered)}</b></div><div class="sample-signature"><span>${t('receiverSignature')}</span><b>A. Chen</b></div></div><fieldset class="receipt-checklist"><legend>${t('reviewChecks')}</legend>${['checkReference','checkSignature','checkDeliveryDate'].map((key,i)=>`<label><input type="checkbox" id="receipt-check-${i}">${t(key)}</label>`).join('')}</fieldset>
    <label class="form-label">${t('replacementReason')}<textarea id="replacement-reason" maxlength="1000" rows="2" placeholder="${t('replacementPlaceholder')}"></textarea></label><p id="review-error" class="contribution-error" role="alert" hidden></p>`;
}
