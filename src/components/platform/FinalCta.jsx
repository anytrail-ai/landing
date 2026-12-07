import { ArrowRight } from 'lucide-react'
import CtaLink from '../CtaLink'
import { useLanguage } from '../../i18n/useLanguage'

// The people a visitor will talk to. Photos are their LinkedIn profile
// pictures, cropped square in public/team; the CSS makes them round.
const REPS = [
  { name: 'Miguel Merlin', photo: '/team/miguel-merlin.jpg' },
  { name: 'Ivan Farfan', photo: '/team/ivan-farfan.jpg' },
]

// The page's last call to action: a full-width strip with the pitch on the
// left and, on the right, what the call is for, the button, and the two
// people who will be on it. A page with its own closing words passes them
// as `copy` (title, body, cta), and its own `location` for the click event.
function FinalCta({ copy: own, location = 'final' }) {
  const { copy } = useLanguage()
  const c = own ?? copy.platform.finalCta

  return (
    <section className="finalcta">
      <div className="finalcta__inner" data-reveal>
        <h2 className="finalcta__title">{c.title}</h2>
        <div className="finalcta__side">
          <p className="finalcta__body">{c.body}</p>
          <div className="finalcta__actions">
            <CtaLink className="hero__cta finalcta__cta" location={location}>
              {c.cta}
              <ArrowRight className="hero__cta-icon" size={18} aria-hidden="true" />
            </CtaLink>
            <span className="finalcta__faces">
              {/* Each face shows its name on hover, and on keyboard focus,
                  which is why it can be tabbed to. */}
              {REPS.map((rep) => (
                <span key={rep.name} className="finalcta__face" tabIndex={0}>
                  <img src={rep.photo} alt={rep.name} width="40" height="40" loading="lazy" />
                  <span className="finalcta__name" aria-hidden="true">
                    {rep.name}
                  </span>
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCta
