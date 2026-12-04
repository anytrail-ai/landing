import './CustomerLogos.css'

// The customers shown wherever the site says "Trusted by": the platform home
// and the book-a-demo page. One list, so the two never disagree.
//
// Files in public/customers are trimmed, flattened onto white and capped at
// 120px tall from the originals in src/assets/customers (tenant logos from
// the CRM, plus three taken from the companies' own sites). The CSS blends
// the white away and greys them so eight different brands read as one row,
// which only works on a light ground.
const CUSTOMERS = [
  { name: 'Hidrorey Industrial', file: 'hidrorey-industrial' },
  { name: 'Allied Printing', file: 'allied-printing' },
  { name: 'Grubpak', file: 'grubpak' },
  { name: 'IPPSA', file: 'ippsa' },
  { name: 'MPM Soluciones de Limpieza', file: 'mpm' },
  { name: 'Industrium', file: 'industrium' },
  { name: 'Maillard', file: 'maillard' },
  { name: 'Ziga Pro Tools', file: 'ziga-pro-tools' },
]

// The list only. The caller lays it out through `className` (a grid or a
// row) and supplies its own label.
function CustomerLogos({ className = '' }) {
  return (
    <ul className={`customer-logos ${className}`.trim()}>
      {CUSTOMERS.map((cu) => (
        <li key={cu.file}>
          <img src={`/customers/${cu.file}.webp`} alt={cu.name} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}

export default CustomerLogos
