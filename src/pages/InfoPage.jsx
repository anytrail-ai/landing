import { ArrowRight } from 'lucide-react'
import '../components/Hero.css'
import '../components/platform/platform.css'
import '../components/platform/integrations.css'
import Band from '../components/Band'
import CtaLink from '../components/CtaLink'
import { useReveal } from '../hooks/useReveal'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES } from '../i18n/copy'
import { CASE_STUDY_PAGES } from '../i18n/copyCaseStudies'

// The short platform pages the header links to: about us, agents, partners
// and the case study index. One layout, borrowed from the integrations page;
// copyInfoPages.js holds each page's text and describes its shape.
function InfoPage({ copyKey }) {
  useReveal()
  const { copy, lang } = useLanguage()
  const c = copy[copyKey]

  const more = (item) =>
    item.page && (
      <a className="mods__link" href={ROUTES[lang][item.page]}>
        {item.link}
        <ArrowRight size={14} aria-hidden="true" />
      </a>
    )

  const cards = c.list.caseStudies
    ? CASE_STUDY_PAGES.map((page) => ({
        name: copy[page].name,
        body: copy[page].h1,
        page,
        link: c.list.link,
      }))
    : c.list.cards

  return (
    <>
      <section className="hero intg-hero">
        <div className="hero__inner">
          <p className="intg-hero__label">{c.hero.label}</p>
          <h1 className="hero__title">{c.hero.title}</h1>
          <p className="hero__subtitle">{c.hero.body}</p>
          <div className="hero__actions">
            <CtaLink className="hero__cta" location={`${copyKey}_hero`}>
              {c.hero.cta}
              <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
            </CtaLink>
          </div>
        </div>
      </section>

      <Band label={c.list.label} title={c.list.title} className="intg">
        <ul className="intg__grid">
          {cards.map((card) => (
            <li key={card.name} className="intg__card" data-reveal>
              <h3>{card.name}</h3>
              <p>{card.body}</p>
              {more(card)}
            </li>
          ))}
        </ul>
      </Band>

      {c.points && (
        <Band
          tone="ink"
          label={c.points.label}
          title={c.points.title}
          intro={c.points.body}
          className="intg"
        >
          <ul className="intg__control">
            {c.points.items.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {more(item)}
              </li>
            ))}
          </ul>
        </Band>
      )}
    </>
  )
}

export default InfoPage
