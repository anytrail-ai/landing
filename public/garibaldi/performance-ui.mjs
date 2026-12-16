import { age, outstanding } from './model.mjs?v=20261216-10';
import { agentCompletion, overdueBlockers, delinquentCustomers, paymentBlocker } from './performance-model.mjs?v=20261216-10';

export function renderAgentPerformance(rows, currency, { t, esc, money, locale }) {
  const fill = (key, values) => Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), t(key));
  const invoices = count => count === 1 ? t('perfOneInvoice') : fill('perfInvoices', { count });
  const days = count => count === 1 ? t('perfOneDay') : fill('perfDays', { count });
  const cause = name => t(`perfCause_${name}`);
  const link = r => `<button class="text-link" data-action="open" data-id="${r.id}">${r.id}</button>`;

  const agent = agentCompletion(rows, currency);
  const peak = Math.max(1, ...agent.months.map(m => m.agent + m.assisted));
  const monthName = month => new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-MX', { month:'long', timeZone:'UTC' }).format(new Date(`${month}-15T12:00:00Z`));
  const segment = (kind, count) => count ? `<span class="${kind}" style="width:${count / peak * 100}%">${count}</span>` : '';

  const blockers = overdueBlockers(rows, currency);
  const worst = blockers[0]?.amount || 1;
  const customers = delinquentCustomers(rows, currency);
  const empty = `<p class="perf-empty">${t('perfNoOverdue')}</p>`;

  return `<section class="content-section perf-agent">
      <div class="perf-agent-summary"><h2>${t('perfAgentTitle')}</h2><p class="section-description">${t('perfAgentHint')}</p>
        <p class="perf-agent-count"><strong>${agent.count}</strong><span>${fill('perfOf', { total: agent.total })}</span></p>
        <dl class="perf-facts"><div><dt>${t('perfRate')}</dt><dd>${Math.round(agent.rate * 100)}%</dd></div><div><dt>${t('perfAmount')}</dt><dd>${money(agent.amount)}</dd></div><div><dt>${t('perfSubmitted')}</dt><dd>${fill('perfSubmittedOf', { count: agent.submittedByAgent, total: agent.submitted })}</dd></div></dl></div>
      <div><div class="perf-months-heading"><h3>${t('perfByMonth')}</h3><div class="perf-legend"><span class="agent">${t('perfAgent')}</span><span class="assisted">${t('perfAssisted')}</span></div></div>
        <div class="perf-months">${agent.months.map((m, i) => `<div><span>${monthName(m.month)}${i === agent.months.length - 1 ? ` <small>${t('perfPartialMonth')}</small>` : ''}</span><div role="img" aria-label="${t('perfAgent')}: ${m.agent}. ${t('perfAssisted')}: ${m.assisted}">${segment('agent', m.agent)}${segment('assisted', m.assisted)}</div></div>`).join('')}</div>
        ${agent.reasons.length ? `<h3>${t('perfReasons')}</h3><ul class="perf-reasons">${agent.reasons.map(r => `<li>${cause(r.cause)} <b>${r.count}</b></li>`).join('')}</ul>` : ''}
        <p class="helper">${t('perfSample')}</p></div>
    </section>
    <div class="perf-overdue">
      <section class="content-section"><h2>${t('perfBlockersTitle')} <small>${currency}</small></h2><p class="section-description">${t('perfBlockersHint')}</p>
        ${blockers.length ? `<ol class="perf-blockers">${blockers.map(b => `<li><div><strong>${cause(b.name)}</strong><b>${money(b.amount)}</b></div><div class="perf-bar"><span style="width:${b.amount / worst * 100}%"></span></div><small>${invoices(b.invoices.length)} · ${b.invoices.map(link).join(', ')}</small></li>`).join('')}</ol>` : empty}</section>
      <section class="content-section"><h2>${t('perfDelinquentsTitle')} <small>${currency}</small></h2><p class="section-description">${t('perfDelinquentsHint')}</p>
        ${customers.length ? `<div class="table-scroll" tabindex="0" role="region" aria-label="${t('perfDelinquentsTitle')}"><table class="invoice-table perf-customers"><thead><tr><th>${t('perfCustomer')}</th><th class="numeric">${t('perfOverdueBalance')}</th><th class="numeric">${t('perfOldest')}</th><th class="numeric" title="${t('perfUsualHint')}">${t('perfUsual')}</th><th>${t('perfWhy')}</th></tr></thead><tbody>${customers.map(c => `<tr><td><strong>${esc(c.name)}</strong></td><td class="numeric"><strong>${money(c.amount)}</strong></td><td class="numeric">${days(c.oldest)}</td><td class="numeric">${c.usualDelay === null ? '—' : days(c.usualDelay)}</td><td>${c.invoices.map(r => `<div class="perf-cause">${cause(paymentBlocker(r))} <small>${link(r)} · ${money(outstanding(r))} · ${days(age(r))}</small></div>`).join('')}</td></tr>`).join('')}</tbody></table></div><p class="helper">${t('perfUsual')}: ${t('perfUsualHint').toLowerCase()}.</p>` : empty}</section>
    </div>`;
}
