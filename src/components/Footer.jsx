import './Footer.css'
import { useLanguage } from '../i18n/useLanguage'
import { ROUTES, CLUSTER_PAGES, AR_WORKFLOW_PAGES, productRoute } from '../i18n/copy'
import { buildMenus } from './siteMenus'

// Our social profiles. Brand marks are drawn here because lucide-react no
// longer ships any.
const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/anytrail/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@anytrail',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    name: 'X',
    href: 'https://x.com/anytrailai',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
]

function SocialLinks() {
  const { copy } = useLanguage()

  return (
    <nav className="footer__social" aria-label={copy.platform.menu.social}>
      {SOCIALS.map(({ name, href, path }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d={path} />
          </svg>
        </a>
      ))}
    </nav>
  )
}

// The header's menus again, as columns: one per menu, its groups underneath.
function FooterMenus() {
  const { lang, copy } = useLanguage()

  return (
    <nav className="footer__menus" aria-label={copy.platform.menu.footerLabel}>
      {buildMenus(lang, copy).map((menu) => (
        <div key={menu.id} className="footer__menu">
          <h2 className="footer__menu-title">{menu.label}</h2>
          {menu.groups.map((group, i) => (
            <div key={i} className="footer__group">
              {/* A subheading that only repeats the column's title is left out. */}
              {group.label && group.label !== menu.label && (
                <h3 className="footer__links-label">{group.label}</h3>
              )}
              <ul className="footer__links-list">
                {group.links.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </nav>
  )
}

function Footer() {
  const { lang, page, product, copy } = useLanguage()

  // Platform pages close on the menus and one line: who we are and where
  // to find us. The privacy policy is in the About column.
  if (!product) {
    return (
      <footer className="footer footer--line">
        <FooterMenus />
        <div className="footer__inner">
          <div className="footer__brand">
            <img
              className="footer__mark"
              src="/anytrail-mark.png"
              alt=""
              width="157"
              height="166"
            />
            <span className="footer__logo">anytrail</span>
            <p className="footer__tagline">{copy.platform.footerLine}</p>
          </div>
          <SocialLinks />
        </div>
      </footer>
    )
  }

  // The cluster pages are sales-agent reading, so they are linked from every
  // CRM page, including each other. A page reachable from
  // one place only is a page Google treats as an afterthought. AR pages keep
  // to their own funnel.
  const links = (product === 'ar' ? AR_WORKFLOW_PAGES : CLUSTER_PAGES).filter((p) => p !== page)

  return (
    <footer className="footer">
      <FooterMenus />
      <div className="footer__inner">
        <span className="footer__logo">anytrail</span>
        <p className="footer__tagline">{copy.footer.tagline}</p>
        {product === 'crm' && (
          <a className="footer__demo" href={ROUTES[lang].demo}>
            {copy.thanks.demoCta}
          </a>
        )}
        {product === 'ar' && (
          <a className="footer__demo" href={productRoute(lang, page, 'schedule')}>
            {copy.navbar.cta}
          </a>
        )}

        {links.length > 0 && (
          <nav className="footer__links" aria-label={copy.footer.linksLabel}>
            <h2 className="footer__links-label">{copy.footer.linksLabel}</h2>
            <ul className="footer__links-list">
              {links.map((p) => (
                <li key={p}>
                  <a href={ROUTES[lang][p]}>{copy[p].navLabel}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <SocialLinks />
      </div>
    </footer>
  )
}

export default Footer
