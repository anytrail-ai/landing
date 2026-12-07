import { ArrowRight } from 'lucide-react'
import './CaseStudyCards.css'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES } from '../i18n/copy'
import { CASE_STUDY_PAGES } from '../i18n/copyCaseStudies'

// One card per case study: the customer's logo, the study's headline and a
// link to it. Used wherever the case studies are listed (the case study
// index and the ERP page), so a new study appears in all of them by itself.
// `link` is the label of the link on each card.
function CaseStudyCards({ link }) {
  const { copy, lang } = useLanguage()

  return (
    <ul className="cs-cards">
      {CASE_STUDY_PAGES.filter((page) => ROUTES[lang][page]).map((page) => (
        <li key={page} data-reveal>
          <a className="cs-card" href={ROUTES[lang][page]}>
            <span className="cs-card__logo">
              <img src={`/customers/${copy[page].logo}.webp`} alt={copy[page].name} loading="lazy" />
            </span>
            <h3 className="cs-card__title">{copy[page].h1}</h3>
            <span className="cs-card__link">
              {link}
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default CaseStudyCards
