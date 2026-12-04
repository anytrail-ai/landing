import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import './Navbar.css'
import CtaLink from './CtaLink'
import { useLanguage } from '../i18n/useLanguage'
import { LANGS, LANG_PATH, ROUTES } from '../i18n/copy'
import { useHeroTone, useNavVariant } from './platform/heroTone'
import { buildMenus } from './siteMenus'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  // Wide screens: the id of the dropdown that is open. Narrow screens: whether
  // the sheet holding all of them is.
  const [openMenu, setOpenMenu] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const headerRef = useRef(null)
  const { lang, page, product, copy } = useLanguage()
  const { dark: heroDark } = useHeroTone()
  const nav = useNavVariant()
  const home = page === 'home'
  // The home page's preview variants without links stay bare.
  const showMenu = !home || nav.links
  // Light contents: over a dark hero until the bar turns solid, and always
  // on the moss bar.
  const onDark = home && !sheetOpen && (nav.moss || (heroDark && !scrolled))
  const menus = buildMenus(lang, copy)
  const m = copy.platform.menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = () => {
    setOpenMenu(null)
    setSheetOpen(false)
  }

  const anyOpen = openMenu !== null || sheetOpen
  useEffect(() => {
    if (!anyOpen) return
    const onKey = (e) => e.key === 'Escape' && closeAll()
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) closeAll()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [anyOpen])

  return (
    <header
      ref={headerRef}
      className={[
        'navbar',
        scrolled && 'navbar--scrolled',
        sheetOpen && 'navbar--open',
        onDark && 'navbar--onDark',
        home && nav.moss && 'navbar--moss',
        home && nav.pill && 'navbar--pill',
        showMenu && 'navbar--links',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="navbar__inner">
        <a
          className="navbar__logo"
          href={LANG_PATH[lang]}
          aria-label="Anytrail home"
        >
          <img
            className="navbar__logo-mark"
            src="/anytrail-mark.png"
            alt=""
            width="157"
            height="166"
          />
          <span className="navbar__logo-text">anytrail</span>
        </a>

        {showMenu && (
          <nav
            id="navbar-menu"
            className="navbar__menu"
            aria-label={m.label}
            // A link to a section of the page being read does not reload it,
            // so the menu has to close itself.
            onClick={(e) => e.target.closest('a') && closeAll()}
          >
            {menus.map((menu) => {
              const open = openMenu === menu.id
              return (
                <div
                  key={menu.id}
                  className={`navbar__item${open ? ' navbar__item--open' : ''}`}
                  onMouseEnter={() => setOpenMenu(menu.id)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null)
                  }}
                >
                  <button
                    type="button"
                    className="navbar__link navbar__trigger"
                    aria-expanded={open}
                    aria-controls={`navbar-panel-${menu.id}`}
                    // The pointer has already opened it by hovering, so only
                    // a keyboard press (detail 0) closes it again.
                    onClick={(e) =>
                      setOpenMenu(open && e.detail === 0 ? null : menu.id)
                    }
                  >
                    {menu.label}
                    <ChevronDown className="navbar__chevron" aria-hidden="true" />
                  </button>
                  <div className="navbar__panel" id={`navbar-panel-${menu.id}`}>
                    <div
                      className={`navbar__card${
                        menu.stack ? ' navbar__card--stack' : ''
                      }`}
                    >
                      {menu.blurb && (
                        <div className="navbar__blurb">
                          <p className="navbar__blurb-title">{menu.label}</p>
                          <p className="navbar__blurb-text">{menu.blurb}</p>
                        </div>
                      )}
                      {menu.groups.map((group, i) => (
                        <div key={i} className="navbar__group">
                          {group.label && (
                            <h2 className="navbar__group-label">{group.label}</h2>
                          )}
                          <ul>
                            {group.links.map(({ href, label, Icon }) => (
                              <li key={label}>
                                <a href={href}>
                                  {Icon && <Icon aria-hidden="true" />}
                                  {label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>
        )}

        <div className="navbar__actions">
          {/* The home page's language switch is in the footer. */}
          {!home && (
            <>
            {/* Real links, not state: each language is its own indexable URL. */}
            <nav className="navbar__lang" aria-label="Language / Idioma">
              {LANGS.map((l) => (
                <a
                  key={l}
                  className={`navbar__lang-btn${
                    lang === l ? ' navbar__lang-btn--active' : ''
                  }`}
                  // Same page in the other language. Falls back to that
                  // language's home only if the page has no counterpart.
                  href={ROUTES[l][page] ?? LANG_PATH[l]}
                  hrefLang={l}
                  aria-current={lang === l ? 'true' : undefined}
                >
                  {l.toUpperCase()}
                </a>
              ))}
            </nav>
            </>
          )}

          {/* The platform home has no product of its own, so it brings its
              own label. */}
          <CtaLink className="navbar__cta" location="navbar">
            {product ? copy.navbar.cta : copy.platform.navCta}
          </CtaLink>

          {showMenu && (
            <button
              type="button"
              className="navbar__toggle"
              aria-label={sheetOpen ? m.close : m.open}
              aria-expanded={sheetOpen}
              aria-controls="navbar-menu"
              onClick={() => setSheetOpen((v) => !v)}
            >
              {sheetOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
