import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage'
import { track } from '../analytics'
import { ROUTES } from '../i18n/copy'
import './CustomerLogos.css'

// The customers shown wherever the site says "Trusted by": the platform home
// and the book-a-demo page. One list, so the two never disagree.
//
// Files in public/customers are trimmed, flattened onto white and capped at
// 120px tall from the originals in src/assets/customers (tenant logos from
// the CRM, plus those taken from the companies' own sites). The CSS blends
// the white into the tile and greys them so the brands read as one set,
// which only works on a light ground.
//
// The order is deliberate: the customers with a case study are spread
// through the list rather than bunched at the front, so a badge is in view
// wherever the carousel happens to be, and placed so that in the still
// three-column grid they fall in different rows and different columns.
//
// `caseStudy` is the ROUTES key of the customer's case study page. A customer
// that has one gets a "Case study" badge in the corner of its tile, and the
// whole tile links to the page; one without is a plain tile.
//
// `scale` enlarges a mark that reads too small at the shared height: a badge
// with its name set inside it, next to wordmarks that fill the whole box.
const CUSTOMERS = [
  { name: 'Allied Printing', file: 'allied-printing' },
  { name: 'Hidrorey Industrial', file: 'hidrorey-industrial', caseStudy: 'caseHidrorey' },
  { name: 'MPM Soluciones de Limpieza', file: 'mpm' },
  { name: 'Grubpak', file: 'grubpak', caseStudy: 'caseGrubpak' },
  { name: 'Enersafety', file: 'enersafety', scale: 1.4, caseStudy: 'caseEnersafety' },
  { name: 'Industrium', file: 'industrium' },
  { name: 'Maillard', file: 'maillard' },
  { name: 'Ziga Pro Tools', file: 'ziga-pro-tools' },
  { name: 'IPPSA', file: 'ippsa', caseStudy: 'caseIppsa' },
]

// A carousel: the tiles drift sideways in a loop. The list is rendered
// twice so the loop has no seam; the second copy is hidden from assistive
// technology and from the tab order, so a screen reader meets each customer
// once. It stops while the pointer is over it or a link in it has focus,
// and the button stops it for good. With reduced motion asked for, the CSS
// drops the animation and the second copy and lays the tiles out as a
// plain wrapped grid.
//
// `still` skips all of that: one copy of the list, no motion and no button,
// for the caller to lay out as a grid (the book-a-demo page, where a moving
// row beside the form would pull the eye off it).
//
// The caller sizes it through `className` (--tile-w, --tile-h, --logo-h)
// and supplies its own heading; `location` says which page a click came
// from.
function CustomerLogos({ className = '', location, still = false }) {
  const { lang, copy } = useLanguage()
  const c = copy.platform
  const [paused, setPaused] = useState(false)

  const tile = (cu, copyIndex) => {
    const href = cu.caseStudy && ROUTES[lang][cu.caseStudy]
    const hidden = copyIndex > 0
    const mark = (
      <span className="customer-logos__mark">
        <img
          src={`/customers/${cu.file}.webp`}
          alt={hidden ? '' : cu.name}
          loading="lazy"
          style={cu.scale ? { transform: `scale(${cu.scale})` } : undefined}
        />
      </span>
    )
    return (
      <li
        key={`${cu.file}-${copyIndex}`}
        className={hidden ? 'customer-logos__dupe' : undefined}
        aria-hidden={hidden || undefined}
      >
        {href ? (
          <a
            className="customer-logos__tile customer-logos__tile--link"
            href={href}
            tabIndex={hidden ? -1 : undefined}
            onClick={() => track('case_study_click', { customer: cu.file, location, lang })}
          >
            <span className="customer-logos__badge">{c.caseStudyLabel}</span>
            {mark}
          </a>
        ) : (
          <div className="customer-logos__tile">{mark}</div>
        )}
      </li>
    )
  }

  if (still) {
    return (
      <ul className={`customer-logos customer-logos--still ${className}`.trim()}>
        {CUSTOMERS.map((cu) => tile(cu, 0))}
      </ul>
    )
  }

  return (
    <div className={`customer-logos${paused ? ' is-paused' : ''} ${className}`.trim()}>
      <div className="customer-logos__viewport">
        <ul className="customer-logos__track">
          {[0, 1].map((copyIndex) => CUSTOMERS.map((cu) => tile(cu, copyIndex)))}
        </ul>
      </div>
      <button
        type="button"
        className="customer-logos__toggle"
        aria-label={paused ? c.carouselPlay : c.carouselPause}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? (
          <Play size={12} aria-hidden="true" />
        ) : (
          <Pause size={12} aria-hidden="true" />
        )}
      </button>
    </div>
  )
}

export default CustomerLogos
