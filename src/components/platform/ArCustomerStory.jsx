import { ArrowRight } from 'lucide-react'
import Band from '../Band'
import { useLanguage } from '../../i18n/useLanguage'
import { ROUTES } from '../../i18n/copy'
import { track } from '../../analytics'
import './platform.css'
import './ArCustomerStory.css'

export default function ArCustomerStory({ compact = false, location = 'ar_results' }) {
  const { copy, lang } = useLanguage()
  const c = copy.customerStory

  return (
    <Band
      className={`ar-story${compact ? ' ar-story--content' : ''}`}
      label={<><img src="/customers/enersafety.webp" alt="Enersafety" width="40" height="40" loading="lazy" /><span>{c.label}</span></>}
      title={c.title}
      intro={c.body}
    >
      <dl className="results__card ar-story__metrics" data-reveal={compact ? undefined : true}>
        {c.metrics.map((metric) => (
          <div className="results__item" key={metric.label}>
            <dt className="results__text">{metric.label}</dt>
            <dd className="results__value">{metric.value}</dd>
          </div>
        ))}
      </dl>
      <div className="ar-story__footer">
        <p>{c.period}</p>
        <a
          className="mods__link"
          href={ROUTES[lang].caseEnersafety}
          onClick={() => track('case_study_click', { customer: 'enersafety', location, lang })}
        >
          {c.link}<ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </Band>
  )
}
