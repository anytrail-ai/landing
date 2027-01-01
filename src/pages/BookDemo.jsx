import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Check, ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage'
import { track, trackBookingSuccess, trackFit } from '../analytics'
import { FIT_QUESTIONS, markQualified, unfitReasons } from '../fit'
import { bookingAttribution } from '../leadAttribution'
import { LANGS, LANG_PATH, ROUTES, productRoute } from '../i18n/copy'
import { bookSlot, openSlots } from './scheduleApi'
import SlotPicker from './SlotPicker'
import FitQuiz from './FitQuiz'
import { toE164 } from './phone'
import CustomerLogos from '../components/CustomerLogos'
import { zoneLabel, localDateKey, subscribeNever, getServerZone } from './scheduleFormat'
// For the day and time chips SlotPicker renders (.schedule-day and friends).
import './Schedule.css'
import './BookDemo.css'

// Book-a-demo page: the pitch on the left, one card on the right. The card
// asks who the visitor is first and offers times second, so the first thing
// on screen is a short form rather than a calendar. Both steps end in the
// same booking call /schedule makes; team size and interests travel in the
// booking's note, so the backend needs nothing new.
//
// It is also the fit check ads lead to (page 'fitCheck'): the same card with four
// questions first (src/fit.js). Those answers replace team size and interests,
// and a visitor a call would not help goes to /not-a-fit instead.
//
// The page brings its own slim header and footer (see FULLSCREEN_PAGES in
// App.jsx): there is nowhere to go from here but the form or back home.

/** Puts the links in place of {terms} and {privacy}. */
function withLinks(text, links) {
  return text.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? <Fragment key={part}>{links[part]}</Fragment> : part))
}

function buildNote(c, interests, size) {
  const lines = []
  if (interests.length) lines.push(`${c.noteInterest}: ${interests.join(', ')}`)
  if (size) lines.push(`${c.noteSize}: ${size}`)
  return lines.join('\n')
}

function fitNote(c, answers) {
  return FIT_QUESTIONS.map(
    (q) => `${c.noteLabels[q.id]}: ${c.questions[q.id].options[answers[q.id]]}`,
  ).join('\n')
}

function BookDemo() {
  const { lang, page, product, copy } = useLanguage()
  const fit = page === 'fitCheck'
  const c = fit ? copy.fitCheck : copy.bookDemo
  const card = c.card
  const s = copy.schedule
  const locale = lang === 'es' ? 'es-MX' : 'en-US'

  const [step, setStep] = useState(fit ? 'quiz' : 'details')
  const [answers, setAnswers] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', website: '', size: '', phone: '' })
  const [smsConsent, setSmsConsent] = useState(false)
  const [whatsappConsent, setWhatsappConsent] = useState(false)
  const [interests, setInterests] = useState([])
  const [slots, setSlots] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [day, setDay] = useState(null)
  const [picked, setPicked] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const cardRef = useRef(null)
  const formStarted = useRef(false)

  // Browser-only value: '' on the server and the first client render, the
  // real zone after. Same reasoning as Schedule.jsx.
  const zone = useSyncExternalStore(subscribeNever, zoneLabel, getServerZone)

  // Fetched on arrival, not on reaching step two, so the times are already
  // there when the visitor gets to them.
  useEffect(() => {
    openSlots()
      .then((data) => {
        setSlots(data.slots)
        setDay(data.slots.length ? localDateKey(data.slots[0]) : null)
      })
      .catch((err) => {
        track('schedule_error', { step: 'slots', code: err.message, source: page })
        setError(s.errors.generic)
      })
      .finally(() => setLoaded(true))
  }, [s.errors, page])

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function startForm() {
    if (formStarted.current) return
    formStarted.current = true
    track('schedule_form_start', { lang, source: page })
  }

  function toggleInterest(name) {
    setInterests((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    )
  }

  function goTo(next) {
    setStep(next)
    // The card changes height between steps; keep its top on screen.
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    cardRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' })
  }

  function finishQuiz(given) {
    const reasons = unfitReasons(given)
    trackFit('fit_result', { lang, value: reasons.length ? 'not_fit' : 'fit', step: reasons.join('|') || undefined })
    if (reasons.length) {
      window.location.href = ROUTES[lang].notFit
      return
    }
    setAnswers(given)
    goTo('details')
  }

  function submitDetails(e) {
    e.preventDefault()
    if (form.phone.trim() && !toE164(form.phone, lang)) {
      setError(card.phoneInvalid)
      return
    }
    setError(null)
    track('bookdemo_details_submit', { lang, interests: interests.length })
    goTo('time')
  }

  function selectDay(d) {
    setDay(d)
    setPicked(null)
  }

  function pick(slot) {
    setPicked(slot)
    track('schedule_slot_pick', { lang, source: page })
  }

  async function book() {
    if (!picked) return
    setBusy(true)
    setError(null)
    track('schedule_submit', { lang, source: page })
    try {
      const result = await bookSlot({
        name: form.name,
        email: form.email,
        website: form.website,
        note: fit ? fitNote(c, answers) : buildNote(card, interests, form.size),
        ...(fit ? { fitAnswers: answers } : {}),
        ...(form.phone.trim() ? { phone: toE164(form.phone, lang), smsConsent, whatsappConsent } : {}),
        slotStartUtc: picked,
        lang,
        attribution: await bookingAttribution(product ?? 'platform'),
      })
      await trackBookingSuccess({ lang, product: product ?? 'platform', source: page, leadId: result.bookingId })
      if (fit) markQualified()
      // Same hand-off as /schedule: the thanks page shows the manage link in
      // case the confirmation email is slow.
      try {
        window.sessionStorage.setItem('schedule:manageUrl', result.manageUrl)
      } catch {
        // Best-effort only.
      }
      window.location.href = productRoute(lang, page, 'thanks')
    } catch (err) {
      track('schedule_error', { step: 'book', code: err.message, source: page })
      setError(s.errors[err.message] ?? s.errors.generic)
      if (err.message === 'slot_taken') {
        openSlots()
          .then((data) => {
            setSlots(data.slots)
            setDay(data.slots.length ? localDateKey(data.slots[0]) : null)
          })
          .catch(() => {})
        setPicked(null)
      }
      // A rejected website or email is fixed on the first step.
      if (err.message === 'invalid_website' || err.message === 'invalid_input') {
        setStep('details')
      }
      setBusy(false)
    }
  }

  const [reassureBefore, reassureAfter] = card.reassurance.split('{link}')

  return (
    <div className={fit ? 'bookdemo bookdemo--fit' : 'bookdemo'}>
      <header className="bookdemo__bar">
        <div className="bookdemo__bar-inner">
          <a className="bookdemo__logo" href={LANG_PATH[lang]} aria-label="Anytrail home">
            <img src="/anytrail-mark.png" alt="" width="157" height="166" />
            <span>anytrail</span>
          </a>
          <a className="bookdemo__back" href={LANG_PATH[lang]}>
            <ArrowLeft size={14} aria-hidden="true" />
            {c.back}
          </a>
        </div>
      </header>

      <main className="bookdemo__main">
        <div className="bookdemo__grid">
          <div className="bookdemo__pitch">
            <p className="bookdemo__eyebrow">{c.eyebrow}</p>
            <h1>
              {c.title[0]}
              <mark>{c.title[1]}</mark>
              {c.title[2]}
            </h1>

            <ul className="bookdemo__bullets">
              {c.bullets.map((b) => (
                <li key={b}>
                  <span className="bookdemo__check" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            {c.trustedLabel && (
              <>
                <p className="bookdemo__label">{c.trustedLabel}</p>
                <CustomerLogos className="bookdemo__logos" location="bookDemo" still />
              </>
            )}

            {c.quote && <figure className="bookdemo__proof">
              <blockquote>“{c.quote.text}”</blockquote>
              <figcaption>
                <img src={c.quote.photo} alt="" width="40" height="40" />
                <span>
                  <strong>{c.quote.name}</strong>
                  {c.quote.role}
                </span>
              </figcaption>
            </figure>}
          </div>

          <div className="bookdemo__card" ref={cardRef}>
            {step === 'quiz' ? (
              <FitQuiz c={c} lang={lang} onDone={finishQuiz} />
            ) : step === 'details' ? (
              <form onSubmit={submitDetails} onFocus={startForm}>
                <h2>{card.title}</h2>
                <p className="bookdemo__card-intro">{card.intro}</p>

                {error && (
                  <p className="bookdemo__error" role="alert">
                    {error}
                  </p>
                )}

                <label>
                  <span>
                    {card.name}
                    <i aria-hidden="true">*</i>
                  </span>
                  <input required autoComplete="name" value={form.name} onChange={set('name')} />
                </label>
                <label>
                  <span>
                    {card.email}
                    <i aria-hidden="true">*</i>
                  </span>
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                  />
                </label>
                <label>
                  <span>
                    {card.website}
                    <i aria-hidden="true">*</i>
                  </span>
                  <input
                    required
                    minLength={4}
                    inputMode="url"
                    autoComplete="url"
                    placeholder={card.websitePlaceholder}
                    value={form.website}
                    onChange={set('website')}
                  />
                </label>
                <label>
                  {card.phone}
                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder={card.phonePlaceholder}
                    value={form.phone}
                    onChange={set('phone')}
                  />
                </label>
                {/* Always shown: whoever reviews our SMS campaign has to find both boxes on the page. */}
                <label className="bookdemo__consent">
                  <input type="checkbox" checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)} />
                  <span>{withLinks(card.smsConsent, {
                    terms: <a href={ROUTES[lang].terms} target="_blank" rel="noreferrer">{card.termsLink}</a>,
                    privacy: <a href={ROUTES[lang].privacy} target="_blank" rel="noreferrer">{card.privacyLink}</a>,
                  })}</span>
                </label>
                <label className="bookdemo__consent">
                  <input type="checkbox" checked={whatsappConsent} onChange={(e) => setWhatsappConsent(e.target.checked)} />
                  <span>{card.whatsappConsent}</span>
                </label>
                {!fit && <label>
                  {card.size}
                  <select value={form.size} onChange={set('size')}>
                    <option value="">{card.sizePlaceholder}</option>
                    {card.sizes.map((size) => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                </label>}

                {!fit && <fieldset>
                  <legend>{card.interestLabel}</legend>
                  <div className="bookdemo__chips">
                    {card.interests.map((name) => (
                      <button
                        key={name}
                        type="button"
                        className="bookdemo__chip"
                        aria-pressed={interests.includes(name)}
                        onClick={() => toggleInterest(name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </fieldset>}

                <button className="bookdemo__submit">{card.next}</button>
                <p className="bookdemo__fine">
                  {reassureBefore}
                  <a href={ROUTES[lang].privacy}>{card.privacyLink}</a>
                  {reassureAfter}
                </p>
              </form>
            ) : (
              <div className="bookdemo__time">
                <h2>{card.timeTitle}</h2>
                <p className="bookdemo__card-intro">{card.timeIntro}</p>

                {error && (
                  <p className="bookdemo__error" role="alert">
                    {error}
                  </p>
                )}

                <SlotPicker
                  slots={slots}
                  day={day}
                  onDayChange={selectDay}
                  picked={picked}
                  onPick={pick}
                  locale={locale}
                  zone={zone}
                  c={s}
                  loaded={loaded && !error}
                />

                <div className="bookdemo__actions">
                  <button className="bookdemo__submit" onClick={book} disabled={!picked || busy}>
                    {busy ? card.booking : card.submit}
                  </button>
                  <button
                    type="button"
                    className="bookdemo__edit"
                    onClick={() => goTo('details')}
                    disabled={busy}
                  >
                    {card.edit}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bookdemo__foot">
        <span>{copy.platform.footerLine}</span>
        <a href={ROUTES[lang].privacy}>{copy.platform.footerPrivacy}</a>
        {LANGS.filter((l) => l !== lang).map((l) => (
          <a key={l} href={ROUTES[l][page] ?? LANG_PATH[l]} hrefLang={l}>
            {l === 'es' ? 'Español' : 'English'}
          </a>
        ))}
      </footer>
    </div>
  )
}

export default BookDemo
