import { AR_PORTALS } from '../../i18n/copyAr'
import { useLanguage } from '../../i18n/useLanguage'

export default function ArPortals() {
  const { copy } = useLanguage()
  const c = copy.portals

  return (
    <section className="ar-portals" aria-labelledby="ar-portals-title">
      <h2 className="ar-portals__title" id="ar-portals-title">{c.title}</h2>
      <ul className="ar-portals__list">
        {AR_PORTALS.map((name) => <li key={name}>{name}</li>)}
      </ul>
      <p className="ar-portals__body">{c.body}</p>
    </section>
  )
}
