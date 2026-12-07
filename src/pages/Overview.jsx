import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import '../components/Hero.css'
import '../components/platform/platform.css'
import '../components/platform/integrations.css'
import './CaseStudy.css'
import './Overview.css'
import Band from '../components/Band'
import CtaLink from '../components/CtaLink'
import Faq from '../components/platform/Faq'
import FinalCta from '../components/platform/FinalCta'
import { MODULE_ICONS } from '../components/platform/moduleIcons'
import { useLanguage } from '../i18n/useLanguage'
import { LANG_PATH, ROUTES } from '../i18n/copy'
import { useReveal } from '../hooks/useReveal'

// A section heading whose second half is set in the accent colour.
function Marked({ lead, mark }) {
  return (
    <>
      {lead} <em className="ov-mark">{mark}</em>
    </>
  )
}

// The platform overview (/platform): what the platform is, top to bottom.
// The hero with the demo video, the problems each module answers, the
// results, the two ways to put it to work, how it sits on the ERP, a
// customer's word, the FAQ and a last call to action. Most of what it says
// is the home page's copy (copy.platform), laid out as a page to read
// rather than a demo to watch; its own lines are in copyOverview.js.
function Overview() {
  useReveal()
  const { copy, lang } = useLanguage()
  const c = copy.overview
  const p = copy.platform
  const routes = ROUTES[lang]
  const video = copy.about.hero.video
  const quote = copy.caseHidrorey.quote
  const [agentsTier, recordTier, systemsTier] = p.layers.tiers
  const [askItem, agentsItem] = p.layers.more.items
  // The ERP is on the diagram's other side; the rest are the everyday tools.
  const tools = systemsTier.rows.slice(1)

  return (
    <>
      <section className="hero intg-hero ov-hero">
        <div className="hero__inner ov-hero__inner">
          <div>
            <p className="intg-hero__label">{c.hero.label}</p>
            <h1 className="hero__title">{c.hero.title}</h1>
            <p className="hero__subtitle">{c.hero.body}</p>
            <div className="hero__actions">
              <CtaLink className="hero__cta" location="overview_hero">
                {c.hero.cta}
                <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
              </CtaLink>
              <a className="mods__link" href="#modules">
                {c.hero.secondary}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="ov-hero__video">
            <video
              src={video.src}
              poster={video.poster || undefined}
              aria-label={video.label}
              controls
              playsInline
              preload="metadata"
            />
            <figcaption>{c.hero.videoCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* The problems, one card per module. A module with a page of its own
          links to it; the others go to the home page's module demos. */}
      <Band
        id="modules"
        className="intg ov ov-pains"
        title={<Marked lead={c.pains.titleLead} mark={c.pains.titleMark} />}
      >
        <ul className="ov-pains__grid">
          {p.modules.items.map((m) => {
            const Icon = MODULE_ICONS[m.id]
            return (
              <li key={m.id} data-reveal>
                <a
                  className="ov-pain"
                  href={m.page ? routes[m.page] : `${LANG_PATH[lang]}#modules`}
                >
                  <ArrowUpRight className="ov-pain__arrow" size={20} aria-hidden="true" />
                  <h3 className="ov-pain__problem">{c.pains.items[m.id]}</h3>
                  <p className="ov-pain__answer">
                    <span className="ov-pain__name">
                      <Icon size={15} aria-hidden="true" />
                      {m.name}
                      {m.early && <span className="mods__early">{p.modules.early}</span>}
                    </span>
                    {m.body}
                  </p>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="ov-custom" data-reveal>
          <span>
            <strong>{c.pains.custom.lead}</strong> {c.pains.custom.body}
          </span>
          <CtaLink className="mods__link" location="overview_custom">
            {c.pains.custom.cta}
            <ArrowRight size={14} aria-hidden="true" />
          </CtaLink>
        </p>
      </Band>

      <Band className="intg ov ov-results" title={c.results.title}>
        <dl className="results__card" data-reveal>
          {p.results.items.map((item) => (
            <div key={item.value} className="results__item">
              <dt className="results__text">{item.text}</dt>
              <dd className="results__value">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Band>

      {/* Two panels: the assistant you ask, and the agents that run alone.
          Each is a small still of the product over a line of explanation. */}
      <Band
        className="intg ov ov-assist"
        title={<Marked lead={c.assist.titleLead} mark={c.assist.titleMark} />}
      >
        <div className="ov-assist__panels">
          <article className="ov-panel" data-reveal>
            <p className="ov-panel__label">{askItem.name}</p>
            <h3 className="ov-panel__title">{c.assist.ask.title}</h3>
            <div className="ov-shot ov-chat" aria-hidden="true">
              <p className="ov-chat__q">{c.assist.ask.chat.question}</p>
              <p className="ov-chat__a">{c.assist.ask.chat.answer}</p>
              <p className="ov-chat__status">
                <span>
                  <Check size={13} />
                  {c.assist.ask.chat.status}
                </span>
                <span className="ov-chat__action">{c.assist.ask.chat.action}</span>
              </p>
            </div>
            <p className="ov-panel__body">{askItem.body}</p>
          </article>

          <article className="ov-panel" data-reveal>
            <p className="ov-panel__label">{agentsItem.name}</p>
            <h3 className="ov-panel__title">{c.assist.agents.title}</h3>
            <div className="ov-shot" aria-hidden="true">
              {agentsTier.rows.map((row) => (
                <p key={row.name} className="ov-row">
                  <span>
                    <strong>{row.name}</strong>
                    {row.sub}
                  </span>
                  <span className={`ov-tag ov-tag--${row.tone}`}>{row.tag}</span>
                </p>
              ))}
            </div>
            <p className="ov-panel__body">{agentsItem.body}</p>
            <a className="mods__link" href={routes.agents}>
              {c.assist.agents.link}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </article>
        </div>
      </Band>

      {/* The ERP on one side, the everyday tools on the other, one record in
          between; then the case of several ERPs. */}
      <Band
        id="integrations"
        className="intg ov ov-intg"
        title={<Marked lead={c.integrations.titleLead} mark={c.integrations.titleMark} />}
      >
        <div className="ov-intg__intro">
          <p>{p.rollout.paragraphs[0]}</p>
          <a className="mods__link" href={routes.integrations}>
            {p.rollout.link}
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="ov-flow" data-reveal>
          <div className="ov-flow__side">
            <p className="ov-flow__label">
              {c.integrations.erpLabel}
              <span className="ov-tag ov-tag--good">{c.integrations.connected}</span>
            </p>
            <ul className="ov-flow__chips">
              {p.rollout.erps.slice(0, -1).map((name) => (
                <li key={name}>{name}</li>
              ))}
              <li className="is-more">{c.integrations.more}</li>
            </ul>
          </div>
          <div className="ov-flow__hub">
            <span className="ov-flow__node" aria-hidden="true" />
            <strong>{recordTier.name}</strong>
          </div>
          <div className="ov-flow__side">
            <p className="ov-flow__label">{c.integrations.toolsLabel}</p>
            <ul className="ov-flow__chips">
              {tools.map((row) => (
                <li key={row.name}>{row.name}</li>
              ))}
              <li className="is-more">{c.integrations.more}</li>
            </ul>
          </div>
        </div>

        <div className="ov-multi" data-reveal>
          <div>
            <h3 className="ov-multi__title">{c.multi.title}</h3>
            <p className="ov-multi__body">{c.multi.body}</p>
          </div>
          <div className="ov-multi__art" aria-hidden="true">
            <ul className="ov-flow__chips">
              {p.rollout.erps.slice(0, -1).map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <span className="ov-flow__node" />
            <p className="ov-multi__card">
              <strong>{recordTier.title}</strong>
              <span>
                <Check size={13} />
                {c.multi.card}
              </span>
            </p>
          </div>
        </div>
      </Band>

      <Band
        className="intg ov ov-voices"
        title={<Marked lead={c.voices.titleLead} mark={c.voices.titleMark} />}
      >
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
        <a className="mods__link" href={routes.caseStudies}>
          {c.voices.link}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </Band>

      <Faq />
      <FinalCta />
    </>
  )
}

export default Overview
