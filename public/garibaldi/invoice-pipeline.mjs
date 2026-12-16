import { outstanding } from './model.mjs?v=20261216-10';

// Common AR milestones. Customer-specific approvals and documents sit inside them.
export const pipelineStages = [
  { id:'preparation', label:'pipelinePreparation', hint:'pipelinePreparationHint', tone:'neutral' },
  { id:'approval', label:'pipelineApproval', hint:'pipelineApprovalHint', tone:'neutral' },
  { id:'collection', label:'pipelineCollection', hint:'pipelineCollectionHint', tone:'amber' },
  { id:'received', label:'pipelineReceived', hint:'pipelineReceivedHint', tone:'green', cash:true },
  { id:'reconciled', label:'pipelineReconciled', hint:'pipelineReconciledHint', tone:'green', cash:true },
];

export function invoiceStage(row) {
  const balance=outstanding(row);
  if (balance===0 && row.issue==='done') return 'reconciled';
  if (balance===0 && row.paidAmount>0) return 'received';
  if (row.buyer==='approved') return 'collection';
  // Complete packets are submitted automatically. One held by a paused workflow stays in preparation.
  if (row.issue==='ready' || row.buyer==='rejected') return 'preparation';
  if (row.delivery==='confirmed' && (row.buyer==='in_review' || row.portalRef)) return 'approval';
  return 'preparation';
}

export function pipelineSummary(rows, currency) {
  const invoices=rows.filter(row=>row.currency===currency);
  return pipelineStages.map(stage=>{
    const members=invoices.filter(row=>invoiceStage(row)===stage.id);
    return { ...stage, count:members.length, amount:members.reduce((sum,row)=>sum+(stage.cash?(row.paidAmount||0):outstanding(row)),0) };
  });
}

export function sortInvoices(rows) {
  return [...rows].sort((a,b)=>a.due.localeCompare(b.due) || outstanding(b)-outstanding(a) || a.id.localeCompare(b.id));
}
