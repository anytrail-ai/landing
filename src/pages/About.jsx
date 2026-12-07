import { useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import '../components/Hero.css'
import '../components/platform/platform.css'
import '../components/platform/integrations.css'
import './CaseStudy.css'
import './About.css'
import Band from '../components/Band'
import CtaLink from '../components/CtaLink'
import CustomerLogos from '../components/CustomerLogos'
import ModuleScene from '../components/platform/ModuleScene'
import { MODULE_ICONS } from '../components/platform/moduleIcons'
import FinalCta from '../components/platform/FinalCta'
import { useReveal } from '../hooks/useReveal'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES } from '../i18n/copy'

// The platform, laid out across: the modules as a row of tabs, each joined
// by a stem to the bar of the data layer they share, and under it the
// selected module, its text on the left and its demo on the right. The
// modules and their demos are the platform page's (copyPlatform.js).
function Platform({ c }) {
  const { copy, lang } = useLanguage()
  const m = copy.platform.modules
  const [active, setActive] = useState(m.items[0].id)
  const current = m.items.find((item) => item.id === active)
  const CurrentIcon = MODULE_ICONS[current.id]

  return (
    <Band id="platform" label={c.label} title={c.title} intro={c.intro} className="intg">
      <div className="about-plat" data-reveal>
        <div className="about-plat__tabs" role="tablist" aria-label={c.tabsLabel}>
          {m.items.map((item) => {
            const Icon = MODULE_ICONS[item.id]
            const on = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`about-plat-tab-${item.id}`}
                aria-selected={on}
                aria-controls="about-plat-panel"
                className={`about-plat__tab${on ? ' is-active' : ''}`}
                onClick={() => setActive(item.id)}
              >
                <span className="about-plat__icon">
                  <Icon size={16} aria-hidden="true" />
                </span>
                {item.name}
                {item.early && <span className="about-plat__early">{m.early}</span>}
              </button>
            )
          })}
        </div>
        <p className="about-plat__layer">{c.layer}</p>
        <div
          className="about-plat__panel"
          id="about-plat-panel"
          role="tabpanel"
          aria-labelledby={`about-plat-tab-${current.id}`}
        >
          <div className="about-plat__text">
            <p className="about-plat__name">
              <span className="about-plat__icon">
                <CurrentIcon size={16} aria-hidden="true" />
              </span>
              Anytrail {current.name}
            </p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
            {current.page && (
              <a className="mods__link" href={ROUTES[lang][current.page]}>
                {m.explore} {current.name}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
          <ModuleScene key={current.id} id={current.id} scene={current.scene} stepsLabel={m.stepsLabel} />
        </div>
      </div>
    </Band>
  )
}

// About us: who we are (with the demo video), what we build, why it was
// started, who is behind it, what customers say, who backs it, and a call
// to action.
// The modules' text and demos, the logo row, the quote and the closing strip are the ones
// the platform page and the Hidrorey case study use.
function About() {
  useReveal()
  const { copy, lang } = useLanguage()
  const c = copy.about
  const quote = copy.caseHidrorey.quote
  const video = c.hero.video

  return (
    <>
      <section className="hero intg-hero about-hero">
        <div className="hero__inner about-hero__inner">
          <div>
            <p className="intg-hero__label">{c.hero.label}</p>
            <h1 className="hero__title">{c.hero.title}</h1>
            <p className="hero__subtitle">{c.hero.body}</p>
            <div className="hero__actions">
              <CtaLink className="hero__cta" location="about_hero">
                {c.hero.cta}
                <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
              </CtaLink>
              <a className="mods__link" href="#platform">
                {c.hero.secondary}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="about-hero__video">
            {video.src ? (
              <video
                src={video.src}
                poster={video.poster || undefined}
                aria-label={video.label}
                controls
                playsInline
                preload="metadata"
              />
            ) : (
              <div className="about-hero__empty">
                <span className="about-hero__play">
                  <Play size={20} aria-hidden="true" />
                </span>
                <span className="about__draft">{video.missing}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Platform c={c.platform} />

      <Band label={c.story.label} className="intg about-story">
        <div className="about-story__split">
          <figure className="about-story__photo" data-reveal>
            <img src={c.story.photo} alt={c.story.photoAlt} width="1040" height="930" loading="lazy" />
          </figure>
          <div className="about-story__letter" data-reveal>
            <h2 className="band__title">{c.story.title}</h2>
            {c.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="about-story__sign">
              <strong>{c.story.name}</strong>
              {c.story.role}
            </p>
          </div>
        </div>
        <ol className="about-story__timeline">
          {c.story.timeline.map((step, i) => (
            <li key={i} data-reveal>
              <span className="about-story__when">{step.when}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band className="intg">
        <div className="about-team">
          <header className="about-team__head" data-reveal>
            <p className="band__label">{c.team.label}</p>
            <h2 className="band__title">{c.team.title}</h2>
          </header>
          <ul className="about-team__people">
            {c.team.people.map((person) => (
              <li key={person.name} data-reveal>
                <img src={person.photo} alt="" width="640" height="640" loading="lazy" />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band label={c.customers.label} title={c.customers.title} className="intg about-customers">
        <figure className="casestudy__quote" data-reveal>
          <blockquote>“{quote.text}”</blockquote>
          <figcaption>
            <img src={quote.photo} alt="" width="44" height="44" loading="lazy" />
            <span>
              <strong>{quote.name}</strong>
              {quote.role}
            </span>
          </figcaption>
        </figure>
        <CustomerLogos className="trusted__logos" location="about" />
        <a className="mods__link" href={ROUTES[lang].caseStudies}>
          {c.customers.link}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </Band>

      <section className="about-backers" aria-label={c.investors.label}>
        <div className="about-backers__inner">
          <p className="trusted__label">{c.investors.label}</p>
          <ul>
            {c.investors.items.map((item) => (
              <li key={item.name}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <img src={item.logo} alt="" width="36" height="36" loading="lazy" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  )
}

export default About
