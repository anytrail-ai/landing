import CustomerLogos from '../CustomerLogos'
import { useLanguage } from '../../i18n/useLanguage'

// The customer logo row between the hero and the modules: a label and one
// line of logos, ruled off above and below.
function TrustedBy() {
  const { copy } = useLanguage()

  return (
    <section className="trusted" aria-label={copy.platform.trustedLabel}>
      <div className="trusted__inner">
        <p className="trusted__label">{copy.platform.trustedLabel}</p>
        <CustomerLogos className="trusted__logos" />
      </div>
    </section>
  )
}

export default TrustedBy
