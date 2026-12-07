import Section from '../components/Section'
import ClosingCTA from '../components/ClosingCTA'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES } from '../i18n/copy'
import { CASE_STUDY_PAGES } from '../i18n/copyCaseStudies'
// The head, section rhythm and point cards are the long-form pages' own.
import '../components/ClusterPage.css'
import './CaseStudy.css'

// One customer case study, rendered entirely from its copy block (see
// copyCaseStudies.js). The three pages differ only in what they say, so the
// shape lives here. A block without a quote or without points simply has
// none: nothing is rendered for content the customer has not given us.
function CaseStudy({ copyKey }) {
  const { lang, copy } = useLanguage()
  const c = copy[copyKey]
  const ui = copy.caseStudyUi
  const others = CASE_STUDY_PAGES.filter((p) => p !== copyKey && ROUTES[lang][p])

  return (
    <>
      <header className="cluster__head casestudy__head">
        <div className="cluster__head-inner">
          <p className="casestudy__eyebrow">{ui.eyebrow}</p>
          <img
            className="casestudy__logo"
            src={`/customers/${c.logo}.webp`}
            alt={c.name}
            height="44"
          />
          <h1 className="cluster__title">{c.h1}</h1>
          {c.lede.map((p) => (
            <p key={p} className="cluster__lede">
              {p}
            </p>
          ))}

          <dl className="casestudy__facts" aria-label={ui.factsLabel}>
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {c.sections.map((section) => (
        <Section
          key={section.title}
          label={section.label}
          title={section.title}
          className="cluster__section"
          wide={Boolean(section.points)}
        >
          {section.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}

          {section.points && (
            <ul className="cluster__grid">
              {section.points.map((point) => (
                <li key={point.title} className="cluster__card">
                  <h3 className="cluster__card-title">{point.title}</h3>
                  <p className="cluster__card-body">{point.body}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      ))}

      {c.quote && (
        <Section className="cluster__section">
          <figure className="casestudy__quote">
            <blockquote>“{c.quote.text}”</blockquote>
            <figcaption>
              <img src={c.quote.photo} alt="" width="44" height="44" loading="lazy" />
              <span>
                <strong>{c.quote.name}</strong>
                {c.quote.role}
              </span>
            </figcaption>
          </figure>
        </Section>
      )}

      {others.length > 0 && (
        <Section className="cluster__section">
          <nav className="cluster__related" aria-label={ui.moreLabel}>
            <h2 className="cluster__related-label">{ui.moreLabel}</h2>
            <ul className="cluster__related-list">
              {others.map((p) => (
                <li key={p}>
                  <a href={ROUTES[lang][p]}>
                    <img
                      className="casestudy__more-logo"
                      src={`/customers/${copy[p].logo}.webp`}
                      alt={copy[p].name}
                      loading="lazy"
                    />
                    {copy[p].h1}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Section>
      )}

      <ClosingCTA
        title={c.closing.title}
        body={c.closing.body}
        cta={c.closing.cta}
        location={copyKey}
      />
    </>
  )
}

export default CaseStudy
