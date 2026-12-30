import { ArrowRight } from 'lucide-react'
import Band from '../Band'
import { useLanguage } from '../../i18n/useLanguage'
import { ROUTES } from '../../i18n/copy'
import { track } from '../../analytics'

export default function ArCustomerStory() {
  const { copy, lang } = useLanguage()
  const c = copy.customerStory

  return (
    <Band
      className="ar-story"
      label={<><img src="/customers/enersafety.webp" alt="Enersafety" width="40" height="40" loading="lazy" /><span>{c.label}</span></>}
      title={c.title}
      intro={c.body}
    >
      <dl className="results__card ar-story__metrics" data-reveal>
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
          onClick={() => track('case_study_click', { customer: 'enersafety', location: 'ar_results', lang })}
        >
          {c.link}<ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </Band>
  )
}
