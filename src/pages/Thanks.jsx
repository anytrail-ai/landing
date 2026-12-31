import { useEffect, useSyncExternalStore } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES, productRoute } from '../i18n/copy'
import { track } from '../analytics'
import { metaTrack } from '../metaPixel'
import { takeQualified } from '../fit'
import './Thanks.css'

// Written by Schedule.jsx right before the redirect here. Read via
// useSyncExternalStore, the same hydration-safe pattern zoneLabel/
// getServerZone use in Schedule.jsx: this page is prerendered, so the server
// (and the client's first, hydration-matching render) must always see null
// here, the same as if sessionStorage were simply empty; it never changes
// again after mount, so subscribe has nothing to listen for.
const subscribeNever = () => () => {}
const getServerManageUrl = () => null
function readManageUrl() {
  try {
    return window.sessionStorage.getItem('schedule:manageUrl')
  } catch {
    return null
  }
}

function Thanks() {
  const { lang, page, product, copy } = useLanguage()
  const crm = product === 'crm'
  const c = copy.thanks
  const manageUrl = useSyncExternalStore(subscribeNever, readManageUrl, getServerManageUrl)

  // A booking landed here, so tell Meta it was a lead. `Schedule` is sent only
  // when the booking passed the fit check, so an ad set optimising on it learns
  // from the people we want, not from everyone who books. Both are standard
  // event names, which is what ad sets can optimise on.
  useEffect(() => {
    metaTrack('Lead', { content_name: crm ? 'commercial_process_review' : 'platform_walkthrough' })
    if (takeQualified()) metaTrack('Schedule', { content_name: 'qualified_demo' })
  }, [crm])

  return (
    <section className="thanks">
      <div className="thanks__inner">
        <h1 className="thanks__title">{c.title}</h1>
        <p className="thanks__body">{c.body}</p>
        {manageUrl && (
          <p className="thanks__manage">
            {c.manageSave} <a href={manageUrl}>{manageUrl}</a>
          </p>
        )}
        <p className="thanks__demo-lead">{c.demoLead}</p>
        <a
          className="thanks__demo"
          href={crm ? ROUTES[lang].demo : ROUTES[lang].overview}
          onClick={() =>
            track('demo_cta_click', { location: 'thanks', lang, dest: crm ? 'demo' : 'overview', product })
          }
        >
          {c.demoCta}
        </a>
        <a className="thanks__back" href={productRoute(lang, page, 'home')}>
          {c.back}
        </a>
      </div>
    </section>
  )
}

export default Thanks
