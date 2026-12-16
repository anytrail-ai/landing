import { renderWorkflowGrid, renderWorkflowDetail, drawWorkflowGraph } from './workflow-ui.mjs?v=20261216-10';
import { TODAY } from './model.mjs?v=20261216-10';

// Fictional customer policies, independent of invoice due dates and promises.
export function initialProcedures() {
  const policy = (payDays, leadDays, submission, review, notes) => ({ payDays, leadDays, submission, review, notes });
  return {
    'Maderas Quillay': policy([15, 30], 4, 'Portal abierto de lunes a viernes hasta las 16:00.', 'Compras valida la OC antes de la aprobación de cuentas por pagar.', [
      'Solo se incluyen facturas aprobadas al menos cuatro días naturales antes de la corrida de pago.',
      'Si la referencia de la OC no coincide, corregir el expediente y reenviarlo por el mismo portal.',
    ]),
    'Salmones Bahía Lenga': policy([10, 25], 5, 'Recepción de expedientes en Coupa de lunes a jueves, hasta las 14:00.', 'La bodega de la planta de proceso debe validar el comprobante firmado.', [
      'El comprobante de recibido lo proporciona Transportes Cordillera Azul; debe incluir firma, fecha y referencia de entrega.',
      'Este procedimiento de ejemplo requiere factura fiscal en PDF y XML como requisito separado.',
    ]),
    'Embalajes Tres Cumbres': policy([20], 6, 'Expedientes por correo. Cierre de recepción: día 14 a las 14:00.', 'Compras confirma los adjuntos; cuentas por pagar responde por correo.', [
      'Realiza una corrida de pago al mes, el día 20. Después del corte, confirmar la siguiente ventana con cuentas por pagar.',
      'Enviar un expediente por asunto, con el número de factura y la OC en el mensaje.',
    ]),
    'Embotelladora Valle Alerce': policy([5, 20], 3, 'Presentar en SAP Business Network antes de las 15:00.', 'El acuse del portal acredita recepción; falta la aprobación del cliente.', [
      'Paga los días 5 y 20. Las facturas aprobadas después del corte se revisan para la siguiente corrida.',
      'Una promesa de pago se registra por separado del vencimiento contractual.',
    ]),
    'Alimentos Los Peumos': policy([], null, 'Presentar por correo de lunes a viernes hasta las 13:00.', 'Cuentas por pagar requiere confirmación de recepción de mercancía.', [
      'No tiene días fijos de pago. Revisar las condiciones de cada factura y confirmar la fecha con cuentas por pagar después de la aprobación.',
      'Confirmar el detalle de aplicación cuando el pago cubra varias facturas o incluya descuentos.',
    ]),
    'Minera Cerro Ceniza': policy(['last'], 5, 'Cargar en Coupa antes de las 17:00 con referencia a la OC.', 'El responsable del servicio debe aceptar la hoja de entrada de servicios.', [
      'Paga el último día del mes. Si cae en inhábil, confirmar con cuentas por pagar la fecha ajustada.',
      'Para servicios se requiere aceptación del servicio; un comprobante de entrega no la sustituye.',
    ]),
    'Redwood Crest Lumber': policy([15], 3, 'Presentar en el portal de la entidad compradora correspondiente.', 'Compras valida la OC y la entidad legal antes de aprobar.', [
      'Una corrida mensual el día 15. Confirmar con cuentas por pagar si una aprobación queda fuera del corte.',
      'Se factura en USD desde la filial de Estados Unidos; no se suma a los saldos en CLP, MXN o PEN.',
    ]),
    'Metales Sierra Ocre': policy([10, 25], 4, 'Cargar en Coupa de lunes a viernes antes de las 15:00.', 'Compras valida la OC y el almacén confirma la recepción del material.', [
      'Se factura en MXN desde la filial de México. La factura fiscal y su XML se entregan junto con la OC.',
      'Una factura aprobada sin fecha de pago se confirma con cuentas por pagar antes del siguiente corte.',
    ]),
    'Conservas Puerto Coral': policy([14, 28], 3, 'Presentar por correo de lunes a viernes hasta las 12:00.', 'Almacén confirma la recepción; cuentas por pagar responde por correo.', [
      'Se factura en PEN desde la filial de Perú. Enviar la guía de remisión firmada con cada expediente.',
      'Una promesa de pago incumplida se confirma de nuevo con cuentas por pagar antes de escalar.',
    ]),
  };
}

const iso = d => d.toISOString().slice(0, 10);
export function paymentWindows(policy, asOf = TODAY, months = 3) {
  if (!policy.payDays.length) return []; // No monthly runs or approval cutoffs for customers without fixed days.
  const anchor = new Date(`${asOf}T12:00:00Z`);
  const result = [];
  for (let offset = 0; offset < months; offset++) {
    const month = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + offset, 1, 12));
    const last = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0, 12)).getUTCDate();
    for (const day of [...new Set(policy.payDays.map(d => d === 'last' ? last : d))].sort((a,b) => a-b)) {
      if (day > last) continue; // No invented February 30 or silent business-day shifting.
      const pay = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), day, 12));
      const cutoff = new Date(pay);
      cutoff.setUTCDate(cutoff.getUTCDate() - policy.leadDays);
      result.push({ pay: iso(pay), cutoff: iso(cutoff), eligible: iso(cutoff) >= asOf });
    }
  }
  return result;
}

function monthCalendar(policy, ui) {
  const { t, date, locale } = ui;
  if (!policy.payDays.length) return `<section class="payment-policy flexible-payment-policy"><div class="procedure-section-heading"><h2>${t('processPaymentTerms')}</h2></div>
    <div class="flexible-payment-status">${ui.icon('clock',20)}<strong>${t('processNoFixedDays')}</strong></div><p class="payment-rule">${t('processFlexibleRule')}</p>
    <dl class="policy-facts"><div><dt>${t('processPaymentReference')}</dt><dd>${t('processInvoiceTerms')}</dd></div><div><dt>${t('processPaymentConfirmation')}</dt><dd>${t('processConfirmEachInvoice')}</dd></div><div><dt>${t('processReceiveWindow')}</dt><dd>${ui.esc(policy.submission)}</dd></div></dl></section>`;
  const windows=paymentWindows(policy);
  const next=windows.find(w=>w.eligible);
  const anchor=new Date(`${TODAY}T12:00:00Z`);
  const first=new Date(Date.UTC(anchor.getUTCFullYear(),anchor.getUTCMonth(),1,12));
  const last=new Date(Date.UTC(anchor.getUTCFullYear(),anchor.getUTCMonth()+1,0,12)).getUTCDate();
  const offset=(first.getUTCDay()+6)%7;
  const monthName=new Intl.DateTimeFormat(locale==='es'?'es-MX':'en-US',{month:'long',year:'numeric',timeZone:'UTC'}).format(anchor);
  const paymentSet=new Set(windows.map(w=>w.pay));
  const cutoffs=new Set(windows.map(w=>w.cutoff));
  const prefix=TODAY.slice(0,8);
  const weekdays=locale==='es'?['L','M','M','J','V','S','D']:['M','T','W','T','F','S','S'];
  return `<section class="payment-policy"><div class="procedure-section-heading"><h2>${t('processPayCalendar')}</h2><span>${t('processMonthly')}</span></div><div class="payment-day-chips">${policy.payDays.map(d=>`<span>${d==='last'?t('processLastDay'):d}</span>`).join('')}</div><p class="payment-rule">${t('processLeadRule').replace('{days}',policy.leadDays)}</p>
    <div class="policy-calendar"><div class="calendar-month">${monthName}</div><div class="calendar-weekdays" aria-hidden="true">${weekdays.map(d=>`<span>${d}</span>`).join('')}</div><div class="calendar-days" role="img" aria-label="${t('processPayCalendar')}: ${monthName}. ${t('processPaymentDays')}: ${policy.payDays.map(day=>day==='last'?t('processLastDay'):day).join(', ')}">${'<span class="blank"></span>'.repeat(offset)}${Array.from({length:last},(_,i)=>{const day=i+1,dayIso=prefix+String(day).padStart(2,'0');return `<span class="${paymentSet.has(dayIso)?'pay-day':''} ${cutoffs.has(dayIso)?'cutoff-day':''} ${dayIso===TODAY?'calendar-today':''}">${day}</span>`;}).join('')}</div></div>
    <div class="calendar-legend"><span><i class="pay-key"></i>${t('processPayRun')}</span><span><i class="cutoff-key"></i>${t('processApprovalCutoff')}</span></div>
    ${next?`<div class="next-window"><small>${t('processNextWindow')}</small><strong>${date(next.pay)}</strong><p>${t('processApprovedBy')} <b>${date(next.cutoff)}</b></p></div>`:''}<p class="policy-footnote">${t('processWindowNote')}</p>
    <dl class="policy-facts"><div><dt>${t('processReceiveWindow')}</dt><dd>${ui.esc(policy.submission)}</dd></div><div><dt>${t('processHolidays')}</dt><dd>${t('processHolidayNote')}</dd></div></dl></section>`;
}

export function renderProcedureGrid(rows, policies, ui, workflows) {
  return renderWorkflowGrid(rows,policies,workflows,ui);
}

export function renderProcedures(rows, policies, customer, stageId, noteDraft, ui, automation) {
  return renderWorkflowDetail(rows,policies,customer,stageId,noteDraft,ui,automation,monthCalendar);
}

export const drawProcedureGraph=drawWorkflowGraph;
