import { age, outstanding } from './model.mjs?v=20261216-10';

// Fictional invoices closed in SAP during Q4 2026, up to the snapshot.
// `manual` is the reason a person stepped in; null means the agent finished alone.
const closed = (id, customer, amount, due, paidOn, manual = null, currency = 'CLP') => ({ id, customer, amount, due, paidOn, manual, currency });
export const closedInvoices = [
  closed('INV-0912', 'Maderas Quillay', 12480000, '2026-09-30', '2026-10-02', 'po_mismatch'),
  closed('INV-0915', 'Alimentos Los Peumos', 5840000, '2026-09-25', '2026-10-06', 'promise_broken'),
  closed('INV-0918', 'Embalajes Tres Cumbres', 7300000, '2026-10-08', '2026-10-07'),
  closed('INV-0921', 'Embotelladora Valle Alerce', 8960000, '2026-10-05', '2026-10-12'),
  closed('INV-0924', 'Salmones Bahía Lenga', 7920000, '2026-10-12', '2026-10-16', 'documents'),
  closed('INV-0927', 'Minera Cerro Ceniza', 14680000, '2026-10-19', '2026-10-21'),
  closed('INV-0930', 'Embalajes Tres Cumbres', 5160000, '2026-10-23', '2026-10-23'),
  closed('INV-0934', 'Embotelladora Valle Alerce', 6920000, '2026-10-20', '2026-10-28', 'no_date'),
  closed('INV-0938', 'Maderas Quillay', 11000000, '2026-10-30', '2026-11-02'),
  closed('INV-0941', 'Salmones Bahía Lenga', 6560000, '2026-11-03', '2026-11-04'),
  closed('INV-0945', 'Alimentos Los Peumos', 4720000, '2026-10-26', '2026-11-09', 'promise_broken'),
  closed('INV-0949', 'Embalajes Tres Cumbres', 8440000, '2026-11-11', '2026-11-10'),
  closed('INV-0953', 'Minera Cerro Ceniza', 11760000, '2026-11-10', '2026-11-13'),
  closed('INV-0957', 'Embotelladora Valle Alerce', 6280000, '2026-11-09', '2026-11-16'),
  closed('INV-0961', 'Maderas Quillay', 9960000, '2026-11-16', '2026-11-19', 'po_mismatch'),
  closed('INV-0965', 'Salmones Bahía Lenga', 5280000, '2026-11-20', '2026-11-20'),
  closed('INV-0969', 'Embalajes Tres Cumbres', 7840000, '2026-11-25', '2026-11-24'),
  closed('INV-0973', 'Minera Cerro Ceniza', 13520000, '2026-11-27', '2026-11-30', 'documents'),
  closed('INV-0978', 'Maderas Quillay', 8280000, '2026-12-01', '2026-12-02'),
  closed('INV-0983', 'Embotelladora Valle Alerce', 7440000, '2026-11-27', '2026-12-04'),
  closed('INV-0988', 'Alimentos Los Peumos', 3880000, '2026-11-25', '2026-12-08', 'promise_broken'),
  closed('INV-0993', 'Salmones Bahía Lenga', 5640000, '2026-12-08', '2026-12-10'),
  closed('INV-0998', 'Embalajes Tres Cumbres', 6520000, '2026-12-14', '2026-12-14'),
  closed('INV-2011', 'Redwood Crest Lumber', 11900, '2026-10-09', '2026-10-13', 'po_mismatch', 'USD'),
  closed('INV-2019', 'Redwood Crest Lumber', 9400, '2026-10-26', '2026-10-28', null, 'USD'),
  closed('INV-2027', 'Redwood Crest Lumber', 13600, '2026-11-12', '2026-11-16', null, 'USD'),
  closed('INV-2036', 'Redwood Crest Lumber', 8800, '2026-12-01', '2026-12-03', null, 'USD'),
  closed('INV-2981', 'Metales Sierra Ocre', 172000, '2026-10-22', '2026-10-27', null, 'MXN'),
  closed('INV-2994', 'Metales Sierra Ocre', 243000, '2026-11-18', '2026-11-25', 'no_date', 'MXN'),
  closed('INV-3002', 'Metales Sierra Ocre', 198500, '2026-12-02', '2026-12-04', null, 'MXN'),
  closed('INV-3981', 'Conservas Puerto Coral', 31400, '2026-10-19', '2026-10-21', null, 'PEN'),
  closed('INV-3990', 'Conservas Puerto Coral', 22800, '2026-11-12', '2026-11-20', 'promise_broken', 'PEN'),
  closed('INV-3998', 'Conservas Puerto Coral', 26300, '2026-12-03', '2026-12-04', null, 'PEN'),
];
export const performanceMonths = ['2026-10', '2026-11', '2026-12'];

// Human steps taken before submission also disqualify it as an automatic submission.
const beforeSubmission = ['complete', 'verify-file', 'confirm-submit', 'accept-contribution', 'return-contribution', 'confirm-request'];
const afterSubmission = ['confirm-buyer', 'confirm-login', 'confirm-clearing', 'confirm-promise', 'confirm-draft'];
export function recordIntervention(row, action) {
  if (!row) return;
  if (beforeSubmission.includes(action)) row.intervention = 'submission';
  else if (afterSubmission.includes(action)) row.intervention ||= 'followup';
}

const sum = (items, value) => items.reduce((total, item) => total + value(item), 0);

export function agentCompletion(rows, currency) {
  const history = closedInvoices.filter(r => r.currency === currency);
  const live = rows.filter(r => r.currency === currency);
  // The only invoices in the live sample that close do so on the snapshot date.
  const closedNow = live.filter(r => outstanding(r) === 0 && r.issue === 'done')
    .map(r => ({ amount: r.amount, paidOn: '2026-12-16', manual: r.intervention ? 'other' : null }));
  const all = [...history, ...closedNow];
  const agent = all.filter(r => !r.manual);
  const submittedLive = live.filter(r => r.delivery === 'confirmed');
  const reasons = {};
  for (const r of all) if (r.manual) reasons[r.manual] = (reasons[r.manual] || 0) + 1;
  return {
    total: all.length, count: agent.length, amount: sum(agent, r => r.amount),
    rate: all.length ? agent.length / all.length : 0,
    submitted: history.length + submittedLive.length,
    submittedByAgent: history.filter(r => !['po_mismatch', 'documents'].includes(r.manual)).length
      + submittedLive.filter(r => r.buyer !== 'rejected' && r.intervention !== 'submission').length,
    reasons: Object.entries(reasons).map(([cause, count]) => ({ cause, count })).sort((a, b) => b.count - a.count),
    months: performanceMonths.map(month => {
      const inMonth = all.filter(r => r.paidOn.startsWith(month));
      const byAgent = inMonth.filter(r => !r.manual).length;
      return { month, agent: byAgent, assisted: inMonth.length - byAgent };
    }),
  };
}

const causes = {
  po_mismatch: 'po_mismatch', missing_receipt: 'documents', document_requested: 'documents', document_review: 'documents',
  ready: 'submission', waiting: 'approval', login: 'approval', no_date: 'no_date',
  promise_broken: 'promise_broken', scheduled: 'late_date', partial: 'partial',
};
export const paymentBlocker = row => causes[row.issue] || 'other';
const overdueRows = (rows, currency) => rows.filter(r => r.currency === currency && outstanding(r) > 0 && age(r) > 0);

function grouped(rows, key) {
  const groups = new Map();
  for (const row of rows) groups.set(key(row), [...(groups.get(key(row)) || []), row]);
  return [...groups].map(([name, invoices]) => ({
    name, amount: sum(invoices, outstanding), oldest: Math.max(...invoices.map(age)),
    invoices: invoices.sort((a, b) => outstanding(b) - outstanding(a)),
  })).sort((a, b) => b.amount - a.amount || b.oldest - a.oldest);
}

export const overdueBlockers = (rows, currency) => grouped(overdueRows(rows, currency), paymentBlocker);

export function delinquentCustomers(rows, currency) {
  return grouped(overdueRows(rows, currency), r => r.customer).map(group => {
    const history = closedInvoices.filter(r => r.customer === group.name && r.currency === currency);
    const late = r => Math.max(0, (Date.parse(r.paidOn) - Date.parse(r.due)) / 86400000);
    return { ...group, usualDelay: history.length ? Math.round(sum(history, late) / history.length) : null };
  });
}
