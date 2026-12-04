import { ArrowRight, Plus } from 'lucide-react'
import CtaLink from '../CtaLink'
import { useLanguage } from '../../i18n/useLanguage'
import { track } from '../../analytics'

// The questions a distributor asks before booking, and the button to book.
// Each question is a native <details>, so it opens without script, every
// answer is in the prerendered page, and find-in-page reaches the closed
// ones. Only one is open at a time: opening a question closes the one that
// was open. The first starts open so the section does not arrive as a list
// of closed doors.
function Faq() {
  const { copy, lang } = useLanguage()
  const c = copy.platform.faq

  return (
    <section className="faq" id="faq">
      <div className="faq__inner">
        <div className="faq__head" data-reveal>
          <p className="faq__label">{c.label}</p>
          <h2 className="faq__title">{c.title}</h2>
          <p className="faq__intro">{c.intro}</p>
          <CtaLink className="hero__cta faq__cta" location="faq">
            {c.cta}
            <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
          </CtaLink>
        </div>

        <div className="faq__list" data-reveal>
          {c.items.map((item, i) => (
            <details
              key={item.q}
              className="faq__item"
              // Sharing a name makes the browser close the others when one
              // opens. Browsers from before that existed get the same from
              // the handler below.
              name="faq"
              open={i === 0}
              onToggle={(e) => {
                const opened = e.currentTarget
                if (!opened.open) return
                opened.parentElement.querySelectorAll('details[open]').forEach((d) => {
                  if (d !== opened) d.open = false
                })
                track('faq_open', { question: i + 1, lang })
              }}
            >
              <summary className="faq__q">
                {item.q}
                <Plus className="faq__icon" size={18} aria-hidden="true" />
              </summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
