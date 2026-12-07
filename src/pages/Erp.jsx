import { Fragment } from 'react'
import { ArrowDown, ArrowRight, Check, Plus } from 'lucide-react'
import '../components/Hero.css'
import '../components/platform/platform.css'
import '../components/platform/integrations.css'
import './Overview.css'
import './Erp.css'
import Band from '../components/Band'
import CaseStudyCards from '../components/CaseStudyCards'
import CtaLink from '../components/CtaLink'
import FinalCta from '../components/platform/FinalCta'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES } from '../i18n/copy'
import { ERP_SYSTEMS } from '../i18n/copyErp'
import { useReveal } from '../hooks/useReveal'

// A section heading whose second half is set in the accent colour.
function Marked({ lead, mark }) {
  return (
    <>
      {lead} <em className="ov-mark">{mark}</em>
    </>
  )
}

// The ERP connections page (/erp): how Anytrail sits on the ERP a
// distributor already runs. The hero sets an ERP screen beside the same
// customer in Anytrail; then which ERPs connect, the three steps, who
// controls the data, the questions, the case studies
// and a last call to action. Its own lines and the ERPs it names are in
// copyErp.js; the control points come from the integrations page's copy.
function Erp() {
  useReveal()
  const { copy, lang } = useLanguage()
  const c = copy.erp
  const routes = ROUTES[lang]
  const { screen, card } = c.hero
  const person = c.systems.person

  return (
    <>
      <section className="hero intg-hero ov-hero erp-hero">
        <div className="hero__inner ov-hero__inner">
          <div>
            <p className="intg-hero__label">{c.hero.label}</p>
            <h1 className="hero__title">{c.hero.title}</h1>
            <p className="hero__subtitle">{c.hero.body}</p>
            <div className="hero__actions">
              <CtaLink className="hero__cta" location="erp_hero">
                {c.hero.cta}
                <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
              </CtaLink>
              <a className="mods__link" href="#control">
                {c.hero.secondary}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* The same customer twice: as rows on an ERP screen, and as what
              Anytrail makes of those rows. Sample data, so hidden from
              assistive technology like the other product stills. */}
          <div className="erp-pair" aria-hidden="true">
            <figure className="erp-screen">
              <figcaption>{screen.caption}</figcaption>
              <pre>
                <span className="erp-screen__title">{screen.title}</span>
                {'\n'}
                {screen.customer}
                {'\n\n'}
                <span className="erp-screen__dim">
                  {screen.columns[0].padEnd(8)}
                  {screen.columns[1].padEnd(14)}
                  {screen.columns[2].padStart(5)}
                  {screen.columns[3].padStart(12)}
                </span>
                {'\n'}
                {screen.rows
                  .map(
                    ([date, item, qty, ext]) =>
                      date.padEnd(8) + item.padEnd(14) + qty.padStart(5) + ext.padStart(12),
                  )
                  .join('\n')}
                {'\n\n'}
                {screen.quote}
                {'\n\n'}
                <span className="erp-screen__dim">{screen.keys}</span>
              </pre>
            </figure>

            <figure className="erp-card">
              <figcaption>{card.caption}</figcaption>
              <div className="erp-card__sheet">
                <p className="erp-card__list">{card.list}</p>
                <p className="erp-card__customer">{card.customer}</p>
                {card.items.map((item) => (
                  <p key={item.title} className="erp-card__item">
                    <strong>{item.title}</strong>
                    {item.body}
                  </p>
                ))}
                <p className="erp-card__next">
                  <Check size={14} />
                  {card.next}
                </p>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Which ERPs: any. The names and logos are examples of that. */}
      <Band
        className="intg ov erp-systems"
        title={<Marked lead={c.systems.titleLead} mark={c.systems.titleMark} />}
      >
        <div className="erp-systems__grid">
          <div className="erp-systems__text">
            <p>{c.systems.body}</p>
            <p>
              <strong>{c.systems.legacy.lead}</strong> {c.systems.legacy.body}
            </p>
          </div>
          <figure className="erp-person" data-reveal>
            <img src={person.photo} alt="" width="72" height="72" loading="lazy" />
            <figcaption>
              <strong>{person.name}</strong>
              <span>{person.role}</span>
              <span className="erp-person__line">{person.line}</span>
            </figcaption>
          </figure>
        </div>
        {/* A carousel, built like the customer logos: the list twice, side
            by side, sliding left by one copy so the loop has no seam. The
            second copy is hidden from assistive technology. It stops under
            the pointer; with reduced motion asked for, the CSS drops the
            second copy and wraps the chips instead. */}
        <div className="erp-logos">
          <ul className="ov-flow__chips erp-logos__track">
            {[0, 1].map((copyIndex) => (
              <Fragment key={copyIndex}>
                {ERP_SYSTEMS.map((erp) => (
                  <li
                    key={erp.name}
                    className={copyIndex ? 'erp-logos__dupe' : undefined}
                    aria-hidden={copyIndex ? true : undefined}
                  >
                    <img
                      src={`/erp/${erp.logo}`}
                      alt={erp.wordmark ? erp.name : ''}
                      loading="lazy"
                    />
                    {!erp.wordmark && erp.name}
                  </li>
                ))}
                <li
                  className={`is-more${copyIndex ? ' erp-logos__dupe' : ''}`}
                  aria-hidden={copyIndex ? true : undefined}
                >
                  {c.systems.any}
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </Band>

      <Band
        className="intg ov erp-how"
        title={<Marked lead={c.how.titleLead} mark={c.how.titleMark} />}
        intro={c.how.body}
      >
        <ol className="erp-steps">
          {c.how.steps.map((step, i) => (
            <li key={step.title} data-reveal>
              <span className="erp-steps__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      {/* Who controls the data: this page's three points, then the three
          the integrations page already makes about acting on it. */}
      <Band
        id="control"
        tone="ink"
        label={c.security.label}
        title={c.security.title}
        intro={c.security.body}
        className="intg erp-control"
      >
        <ul className="intg__control">
          {[...c.security.items, ...copy.integrations.control.items].map((item) => (
            <li key={item.title} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
        <a className="mods__link" href={routes.privacy}>
          {c.security.link}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </Band>

      <section className="band band--paper intg-faq">
        <div className="band__inner intg-faq__inner">
          <div className="intg-faq__side">
            <h2 className="band__title">{c.faq.title}</h2>
            <p>{c.faq.body}</p>
            <CtaLink className="hero__cta" location="erp_faq">
              {c.faq.cta}
              <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
            </CtaLink>
          </div>
          {/* native <details>: every answer is in the prerendered HTML */}
          <div className="intg-faq__list">
            {c.faq.items.map((item, i) => (
              <details key={item.q} className="intg-faq__item" open={i === 0}>
                <summary>
                  {item.q}
                  <Plus className="intg-faq__icon" size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Band
        className="intg ov erp-stories"
        title={<Marked lead={c.stories.titleLead} mark={c.stories.titleMark} />}
      >
        <CaseStudyCards link={c.stories.link} />
        <a className="mods__link" href={routes.caseStudies}>
          {c.stories.all}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </Band>

      <FinalCta copy={c.finalCta} location="erp_final" />
    </>
  )
}

export default Erp
