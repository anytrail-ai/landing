import { useLanguage } from '../../i18n/useLanguage'

// The page's last word: three results on one ink card, each a large figure
// over a short line saying what it measures.
function Results() {
  const { copy } = useLanguage()
  const c = copy.platform.results

  return (
    <section className="results" aria-label={c.label}>
      <dl className="results__card" data-reveal>
        {c.items.map((item) => (
          <div key={item.value} className="results__item">
            {/* What is measured, then its figure; the CSS shows the figure
                on top. */}
            <dt className="results__text">{item.text}</dt>
            <dd className="results__value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Results
