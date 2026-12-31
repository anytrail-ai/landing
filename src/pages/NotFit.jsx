import { useLanguage } from '../i18n/useLanguage'
import { AR_WORKFLOW_PAGES, ROUTES, metaFor } from '../i18n/copy'
import './Thanks.css'

// Where the fit check sends people a call would not help. The page itself
// offers no booking on purpose; the way back is changing an answer.
function NotFit() {
  const { lang, copy } = useLanguage()
  const c = copy.notFit

  return (
    <section className="thanks">
      <div className="thanks__inner">
        <h1 className="thanks__title">{c.title}</h1>
        <p className="thanks__body">{c.body}</p>
        <p className="thanks__demo-lead">{c.readLead}</p>
        <ul className="thanks__links">
          {[...AR_WORKFLOW_PAGES, 'caseEnersafety'].map((page) => (
            <li key={page}>
              <a href={ROUTES[lang][page]}>{metaFor(lang, page).title.split(' | ')[0]}</a>
            </li>
          ))}
        </ul>
        <a className="thanks__back" href={ROUTES[lang].fitCheck}>
          {c.retry}
        </a>
      </div>
    </section>
  )
}

export default NotFit
