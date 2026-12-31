import { useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { FIT_QUESTIONS } from '../fit'
import { trackFit } from '../analytics'

// One question at a time; choosing an answer moves on. Renders inside the
// booking card (BookDemo.jsx), which decides what happens with the answers.
function FitQuiz({ c, lang, onDone }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const headingRef = useRef(null)
  const moved = useRef(false)
  const question = FIT_QUESTIONS[index]
  const q = c.questions[question.id]

  // The button just pressed is gone after a step, which would drop keyboard
  // and screen reader users at the top of the page.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [index])

  function answer(option) {
    const next = { ...answers, [question.id]: option }
    trackFit('fit_answer', { lang, step: question.id, value: option })
    moved.current = true
    setAnswers(next)
    if (index === FIT_QUESTIONS.length - 1) onDone(next)
    else setIndex(index + 1)
  }

  return (
    <div className="fitquiz">
      <p className="fitquiz__progress">
        {c.progress.replace('{n}', index + 1).replace('{total}', FIT_QUESTIONS.length)}
      </p>
      <h2 ref={headingRef} tabIndex={-1}>{q.title}</h2>
      <div className="fitquiz__options">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            className="fitquiz__option"
            aria-pressed={answers[question.id] === option}
            onClick={() => answer(option)}
          >
            {q.options[option]}
          </button>
        ))}
      </div>
      {index > 0 && (
        <button type="button" className="fitquiz__previous" onClick={() => setIndex(index - 1)}>
          <ArrowLeft size={14} aria-hidden="true" />
          {c.previous}
        </button>
      )}
    </div>
  )
}

export default FitQuiz
