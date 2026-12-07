import { useState } from 'react'
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react'

function InteractiveQuiz({ questions = [], moduleTitle }) {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const total = questions.length
  const answeredCount = Object.keys(selectedAnswers).length
  const score = questions.reduce((acc, q, idx) => {
    return selectedAnswers[idx] === q.correctIndex ? acc + 1 : acc
  }, 0)

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))
  }

  const handleReset = () => {
    setSelectedAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="bg-white rounded-3xl border border-lavender-200 shadow-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-lavender-100">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-lavender-100 text-purple-700 flex items-center justify-center">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-purple-900">
              Quick Check Quiz
            </h2>
            <p className="text-xs text-navy-600">
              Test your understanding of {moduleTitle}.
            </p>
          </div>
        </div>

        {submitted && (
          <span className="px-4 py-1.5 rounded-full bg-lavender-100 text-purple-900 text-xs sm:text-sm font-extrabold">
            Score: {score} / {total}
          </span>
        )}
      </div>

      <div className="mt-6 space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[qIdx]
          return (
            <div key={q.question} className="space-y-2.5">
              <p className="text-sm sm:text-base font-bold text-navy-900">
                {qIdx + 1}. {q.question}
              </p>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx
                  const isCorrect = optIdx === q.correctIndex

                  let styleClass =
                    'border-lavender-200 bg-lavender-50/40 text-navy-800 hover:border-purple-400 hover:bg-lavender-50'
                  if (!submitted && isSelected) {
                    styleClass = 'border-purple-600 bg-lavender-100 text-purple-900 font-semibold'
                  } else if (submitted && isCorrect) {
                    styleClass = 'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold'
                  } else if (submitted && isSelected && !isCorrect) {
                    styleClass = 'border-red-300 bg-red-50 text-red-900'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(qIdx, optIdx)}
                      disabled={submitted}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-all ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                      )}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <p className="text-xs text-navy-700 bg-lavender-50 border border-lavender-200 rounded-xl px-3.5 py-2.5">
                  <span className="font-bold text-purple-900">Explanation:</span> {q.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-lavender-100 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-navy-600">
          {submitted
            ? `You answered ${score} out of ${total} correctly.`
            : `${answeredCount} of ${total} questions selected`}
        </p>

        {!submitted ? (
          <button
            type="button"
            disabled={answeredCount < total}
            onClick={() => setSubmitted(true)}
            className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Check Answers
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-lavender-300 bg-white hover:bg-lavender-50 text-purple-800 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Quiz
          </button>
        )}
      </div>
    </div>
  )
}

export default InteractiveQuiz
