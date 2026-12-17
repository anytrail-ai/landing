// Fictional, deterministic snapshot. No network, accounting writes, or persistence.
export const TODAY = '2026-12-16';
const doc = (kind, name, status = 'verified') => ({
  kind, name, status, source: ['invoice', 'po', 'tax_invoice'].includes(kind) ? 'sap' : 'internal',
  sourceAt: `${TODAY} 09:12 UTC`,
});
const row = (id, customer, amount, due, channel, buyer, issue, extra = {}) => ({
  id, customer, amount, due, currency: 'CLP', channel, buyer, issue,
  issued: '2026-11-01', owner: 'Elena Ruiz', delivery: 'confirmed', payment: 'unpaid',
  sap: 'synced', sapDoc: `19000${id.slice(-4)}`, companyCode: 'CL10',
  portalRef: `ACK-${id.slice(-4)}`, checked: `${TODAY} 09:12`,
  docs: [doc('invoice', `${id}.pdf`), doc('po', `PO-${id.slice(-4)}.pdf`), doc('receipt', `POD-${id.slice(-4)}.pdf`)],
  events: [], ...extra,
});
export function initialInvoices() {
  return [
    row('INV-1042', 'Maderas Quillay', 27360000, '2026-12-08', 'ariba', 'rejected', 'po_mismatch', {
      raw: 'Rejected — purchase order reference does not match', po: '4500029184',
      docs: [doc('invoice', 'INV-1042.pdf'), doc('po', 'PO-4500029184.pdf', 'invalid'), doc('receipt', 'POD-1042.pdf')],
    }),
    row('INV-1058', 'Salmones Bahía Lenga', 17100000, '2026-12-16', 'coupa', 'none', 'missing_receipt', {
      delivery: 'not_sent', portalRef: null, po: 'PO-88410', transportStart: -48, // Hours before the snapshot.
      docs: [doc('invoice', 'INV-1058.pdf'), doc('po', 'PO-88410.pdf'),
        { ...doc('tax_invoice', 'FACT-1058.pdf + FACT-1058.xml'), files: ['FACT-1058.pdf', 'FACT-1058.xml'] },
        { ...doc('receipt', '', 'missing'), source: 'carrier', owner: 'Transportes Cordillera Azul', versions: [] }],
      documentRequest: {
        id: 'DR-1058-POD', state: 'draft', company: 'Transportes Cordillera Azul', recipient: 'despacho@cordilleraazul.example',
        contact: 'Elena Ruiz', contactEmail: 'cobranza@garibaldi.example', shipment: 'SHP-88410',
        deliveryRef: 'DN-88410', deliveryDate: '2026-12-10', destination: 'Salmones Bahía Lenga · Andén de recepción 3',
        due: '2026-12-14', feedback: '',
      },
    }),
    row('INV-1063', 'Embalajes Tres Cumbres', 12720000, '2026-12-21', 'email', 'none', 'ready', {
      delivery: 'not_sent', portalRef: null, po: 'PO-22091', cutoff: '2026-12-14',
    }),
    row('INV-1027', 'Embotelladora Valle Alerce', 22480000, '2026-12-01', 'ariba', 'approved', 'no_date', { raw: 'Approved', po: '4500028721' }),
    row('INV-1019', 'Alimentos Los Peumos', 7560000, '2026-11-28', 'email', 'approved', 'promise_broken', {
      promise: '2026-12-11', po: 'PO-9018', raw: 'AP email: payment on December 11',
    }),
    row('INV-1060', 'Minera Cerro Ceniza', 31000000, '2026-12-18', 'coupa', 'in_review', 'waiting', {
      raw: 'Pending Approval', po: 'PO-7612',
      docs: [doc('invoice', 'INV-1060.pdf'), doc('po', 'PO-7612.pdf'), doc('service', 'SES-7612-approved.pdf')],
    }),
    row('INV-1035', 'Maderas Quillay', 10160000, '2026-12-12', 'ariba', 'approved', 'scheduled', {
      payment: 'scheduled', promise: '2026-12-18', raw: 'Approved; payment proposal dated Dec 18', po: '4500029001',
    }),
    row('INV-1008', 'Embotelladora Valle Alerce', 4960000, '2026-11-24', 'ariba', 'approved', 'reconcile', {
      payment: 'paid', sap: 'synced', raw: 'Paid', po: '4500028002', paidAmount: 4960000,
    }),
    row('INV-1046', 'Salmones Bahía Lenga', 8800000, '2026-12-10', 'coupa', 'approved', 'partial', {
      payment: 'partial', paidAmount: 3200000, po: 'PO-88214', raw: 'Approved',
    }),
    row('INV-1067', 'Embalajes Tres Cumbres', 6700000, '2026-12-29', 'email', 'none', 'missing_receipt', {
      delivery: 'not_sent', portalRef: null, po: 'PO-22112',
      docs: [doc('invoice', 'INV-1067.pdf'), doc('po', 'PO-22112.pdf'),
        { ...doc('receipt', '', 'missing'), source: 'carrier', owner: 'Carga Austral Coirón', versions: [] }],
      documentRequest: {
        id: 'DR-1067-POD', state: 'draft', company: 'Carga Austral Coirón', recipient: 'clientes@australcoiron.example',
        contact: 'Elena Ruiz', contactEmail: 'cobranza@garibaldi.example', shipment: 'SHP-22112',
        deliveryRef: 'DN-22112', deliveryDate: '2026-12-15', destination: 'Embalajes Tres Cumbres · Bodega central',
        due: '2026-12-20', feedback: '',
      },
    }),
    row('INV-1052', 'Minera Cerro Ceniza', 15400000, '2026-12-15', 'coupa', 'in_review', 'login', {
      raw: 'Pending Approval (last observed Dec 10)', po: 'PO-7564', checked: '2026-12-10 14:30',
      docs: [doc('invoice', 'INV-1052.pdf'), doc('po', 'PO-7564.pdf'), doc('service', 'SES-7564-approved.pdf')],
    }),
    row('INV-1049', 'Embotelladora Valle Alerce', 3840000, '2026-12-17', 'ariba', 'in_review', 'waiting', { raw: 'Sent', po: '4500029102' }),
    row('INV-2051', 'Redwood Crest Lumber', 28100, '2026-12-09', 'ariba', 'rejected', 'po_mismatch', {
      currency: 'USD', companyCode: 'US10', raw: 'Rejected — purchase order mismatch', po: '4500044121',
      docs: [doc('invoice', 'INV-2051.pdf'), doc('po', 'PO-4500044121.pdf', 'invalid'), doc('receipt', 'POD-2051.pdf')],
    }),
    row('INV-2062', 'Redwood Crest Lumber', 14600, '2026-12-22', 'email', 'none', 'ready', {
      currency: 'USD', companyCode: 'US10', delivery: 'not_sent', portalRef: null, po: '4500044200',
    }),
    row('INV-3014', 'Metales Sierra Ocre', 386000, '2026-12-11', 'coupa', 'approved', 'no_date', {
      currency: 'MXN', companyCode: 'MX10', raw: 'Approved', po: 'PO-30514',
      docs: [doc('invoice', 'INV-3014.pdf'), doc('po', 'PO-30514.pdf'), { ...doc('tax_invoice', 'FACT-3014.pdf + FACT-3014.xml'), files: ['FACT-3014.pdf', 'FACT-3014.xml'] }, doc('receipt', 'POD-3014.pdf')],
    }),
    row('INV-3021', 'Metales Sierra Ocre', 214500, '2026-12-23', 'coupa', 'none', 'missing_receipt', {
      currency: 'MXN', companyCode: 'MX10', delivery: 'not_sent', portalRef: null, po: 'PO-30577',
      docs: [doc('invoice', 'INV-3021.pdf'), doc('po', 'PO-30577.pdf'), { ...doc('tax_invoice', 'FACT-3021.pdf + FACT-3021.xml'), files: ['FACT-3021.pdf', 'FACT-3021.xml'] },
        { ...doc('receipt', '', 'missing'), source: 'carrier', owner: 'Fletes Sierra Regia', versions: [] }],
      documentRequest: {
        id: 'DR-3021-POD', state: 'draft', company: 'Fletes Sierra Regia', recipient: 'trafico@sierraregia.example',
        contact: 'Elena Ruiz', contactEmail: 'cobranza@garibaldi.example', shipment: 'SHP-30577',
        deliveryRef: 'DN-30577', deliveryDate: '2026-12-15', destination: 'Metales Sierra Ocre · Patio de maniobras 2',
        due: '2026-12-18', feedback: '',
      },
    }),
    row('INV-4007', 'Conservas Puerto Coral', 48200, '2026-12-07', 'email', 'approved', 'promise_broken', {
      currency: 'PEN', companyCode: 'PE10', promise: '2026-12-14', raw: 'AP email: payment on December 14', po: 'OC-7741',
    }),
    row('INV-4012', 'Conservas Puerto Coral', 27900, '2026-12-28', 'email', 'none', 'ready', {
      currency: 'PEN', companyCode: 'PE10', delivery: 'not_sent', portalRef: null, po: 'OC-7768',
    }),
  ];
}
export const creditSales = { CLP: 328000000, USD: 110000, MXN: 1650000, PEN: 190000 }; // Fictional 90-day net credit sales.
export const outstanding = r => Math.max(0, r.amount - (r.paidAmount || 0));
export const age = r => Math.max(0, Math.round((Date.parse(TODAY) - Date.parse(r.due)) / 86400000));
export const needsAction = r => !['waiting', 'scheduled', 'done', 'document_requested'].includes(r.issue);
export function metrics(rows, currency) {
  const scoped = rows.filter(r => r.currency === currency);
  const open = scoped.reduce((s, r) => s + outstanding(r), 0);
  return { open, overdue: scoped.reduce((s, r) => s + (age(r) ? outstanding(r) : 0), 0),
    blocked: scoped.filter(r => ['po_mismatch', 'missing_receipt', 'document_requested', 'document_review', 'login'].includes(r.issue)).reduce((s, r) => s + outstanding(r), 0),
    dso: open / creditSales[currency] * 90, action: scoped.filter(needsAction).length };
}
export function packetReady(r) { return r.docs.every(d => d.status === 'verified'); }
export function addEvent(r, key, detail = '') { r.events.unshift({ key, detail, at: '09:42' }); }
export function completePacket(r) {
  // A contribution from another company must pass the separate intake/review flow.
  r.docs = r.docs.map(d => d.status === 'verified' || d.source === 'carrier' ? d : { ...d, status: 'verified', name: d.kind === 'po' ? `PO-${r.currency === 'USD' ? '4500044122' : '4500029185'}-corrected.pdf` : `POD-${r.id.slice(-4)}-signed.pdf` });
  if (r.issue === 'po_mismatch') r.po = r.currency === 'USD' ? '4500044122' : '4500029185';
  if (packetReady(r)) r.issue = 'ready';
  addEvent(r, 'documents_verified');
}

export function createDocumentRequest(r, recipient) {
  const request = r.documentRequest;
  if (!request || !['draft', 'requested', 'returned'].includes(request.state)) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) return false;
  request.recipient = recipient;
  if (request.state === 'draft') request.state = 'requested';
  r.issue = 'document_requested';
  r.sap = 'synced';
  addEvent(r, 'document_requested_event', `${request.company} · ${recipient} · ${request.shipment}`);
  return true;
}

export function validateContribution(file, submitter, delivered) {
  if (!file || !/\.(pdf|png|jpe?g)$/i.test(file.name) || file.size > 10 * 1024 * 1024 || file.size <= 0) return 'fileValidation';
  if (!submitter?.trim() || submitter.trim().length > 100) return 'nameValidation';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(delivered) || !Number.isFinite(Date.parse(delivered)) || delivered > TODAY) return 'dateValidation';
  return null;
}

export function submitContribution(r, { file, submitter, delivered, note = '' }) {
  const request = r.documentRequest;
  if (!request || !['requested', 'returned'].includes(request.state)) return false;
  if (validateContribution(file, submitter, delivered)) return false;
  const d = r.docs.find(d => d.kind === 'receipt');
  const version = { number: d.versions.length + 1, name: file.name, size: file.size,
    submitter: submitter.trim(), delivered, note: note.slice(0, 1000), status: 'review', at: `${TODAY} 09:42 UTC` };
  d.versions.push(version);
  Object.assign(d, { name: version.name, status: 'review', uploadedBy: version.submitter, sourceAt: version.at });
  request.state = 'review';
  r.issue = 'document_review';
  r.sap = 'synced';
  addEvent(r, 'carrier_uploaded', `${request.company} / ${version.submitter} · ${version.name} · v${version.number}`);
  return true;
}

export function reviewContribution(r, accept, feedback = '') {
  const request = r.documentRequest;
  const d = r.docs.find(d => d.kind === 'receipt');
  if (!request || request.state !== 'review' || d?.status !== 'review') return false;
  if (!accept && !feedback.trim()) return false;
  const version = d.versions.at(-1);
  version.status = accept ? 'verified' : 'returned';
  version.feedback = feedback.trim().slice(0, 1000);
  d.status = version.status;
  request.state = accept ? 'accepted' : 'returned';
  request.feedback = version.feedback;
  r.issue = accept && packetReady(r) ? 'ready' : 'document_requested';
  r.sap = 'synced';
  addEvent(r, accept ? 'carrier_accepted' : 'carrier_returned', `${d.name} · v${version.number}${feedback ? ` · ${request.feedback}` : ''}`);
  return true;
}

// The contributor screen intentionally receives a minimal view model. This is a UI
// boundary only; production authorization must construct this scope on the server.
export function contributorView(r) {
  if (!r.documentRequest) return null;
  const q = r.documentRequest;
  const d = r.docs.find(d => d.kind === 'receipt');
  return { id: q.id, state: q.state, company: q.company, contact: q.contact, contactEmail: q.contactEmail,
    shipment: q.shipment, deliveryRef: q.deliveryRef, deliveryDate: q.deliveryDate,
    destination: q.destination, due: q.due, feedback: q.feedback,
    document: { name: d.name, status: d.status, versions: d.versions.map(v => ({ ...v })) } };
}
export function submitPacket(r) {
  if (!packetReady(r) || (r.delivery !== 'not_sent' && r.buyer !== 'rejected')) return false;
  r.delivery = 'confirmed'; r.buyer = 'in_review'; r.issue = 'waiting'; r.sap = 'synced';
  r.portalRef = `DEMO-${r.id.slice(-4)}-02`; r.raw = r.channel === 'email' ? 'Mailbox delivery receipt (approval unconfirmed)' : 'Submitted (buyer approval pending)';
  r.checked = `${TODAY} 09:42`; addEvent(r, 'packet_submitted', r.portalRef); return true;
}
