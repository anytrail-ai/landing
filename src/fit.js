// The fit check in front of the demo calendar (/diagnostic): four questions,
// and whether the answers are worth a call. Labels live in i18n/copyFitCheck.js
// keyed by these ids. The ids are stored on bookings and sent to analytics, so
// rename one only together with the history that uses it.
//
// To change who qualifies, edit `unfit` here; nothing else decides it.
export const FIT_QUESTIONS = [
  { id: 'pain', options: ['portals', 'deductions', 'delivery', 'late', 'contracts', 'none'], unfit: ['none'] },
  { id: 'volume', options: ['under_100', '100_500', '500_2000', 'over_2000'], unfit: ['under_100'] },
  { id: 'role', options: ['owner', 'finance_lead', 'ar_team', 'outside'], unfit: ['outside'] },
  // Asked to order the follow-up, never to turn anyone away.
  { id: 'timing', options: ['now', 'quarter', 'later', 'exploring'], unfit: [] },
]

/** The question ids whose answer rules a call out; empty means a fit. An
 *  unanswered question counts against, so a half-finished check never passes. */
export function unfitReasons(answers) {
  return FIT_QUESTIONS.filter(
    (q) => !q.options.includes(answers[q.id]) || q.unfit.includes(answers[q.id]),
  ).map((q) => q.id)
}

const KEY = 'fit:qualified'

// Set when a booking that passed the check succeeds; read once by the thanks
// page, so a refresh there cannot report the same booking twice.
export function markQualified() {
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    // Best-effort only.
  }
}

export function takeQualified() {
  try {
    const marked = window.sessionStorage.getItem(KEY) === '1'
    window.sessionStorage.removeItem(KEY)
    return marked
  } catch {
    return false
  }
}
