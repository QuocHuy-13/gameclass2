import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  advanceGameProgress,
  createGameProgress,
  formatNumberWithSpaces,
  isCorrectComparison,
  isCorrectNumericAnswer,
  submitGameAnswer,
} from '../games/gameLogic'
import {
  compareQuestions,
  mysteryQuestions,
  roundingQuestions,
  secretQuestions,
} from '../games/questions'
import type { ComparisonSign, GameId, RoundingPlace } from '../games/types'
import type { Language } from '../content'
import { copy } from '../content'

interface GameScreenProps {
  game: GameId
  language: Language
  onBack: () => void
}

export default function GameScreen({ game, language, onBack }: GameScreenProps) {
  const text = copy[language]
  const isSecret = game === 'secret'
  const isCompare = game === 'compare'
  const isMystery = game === 'mystery'
  const isRounding = game === 'rounding'
  const total = isSecret
    ? secretQuestions.length
    : isCompare
      ? compareQuestions.length
      : isMystery
        ? mysteryQuestions.length
        : roundingQuestions.length
  const [progress, setProgress] = useState(createGameProgress)
  const [answer, setAnswer] = useState('')
  const [selectedSign, setSelectedSign] = useState<ComparisonSign | null>(null)
  const completed = progress.questionIndex >= total
  const mysteryQuestion = isMystery && !completed
    ? mysteryQuestions[progress.questionIndex]
    : null
  const roundingQuestion = isRounding && !completed
    ? roundingQuestions[progress.questionIndex]
    : null
  const gameTitle = isSecret
    ? text.secretTitle
    : isCompare
      ? text.compareTitle
      : isMystery
        ? text.mysteryTitle
        : text.roundingTitle
  const progressCount = completed
    ? total
    : progress.questionIndex + Number(progress.feedback === 'correct')
  const percent = (progressCount / total) * 100
  const roundingInstructions: Record<RoundingPlace, string> = {
    tens: text.roundTens,
    hundreds: text.roundHundreds,
    thousands: text.roundThousands,
    tenThousands: text.roundTenThousands,
    hundredThousands: text.roundHundredThousands,
  }

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (completed || progress.feedback === 'correct') return

    if (isCompare) {
      if (selectedSign === null) {
        setProgress((current) => (
          current.feedback === 'correct' ? current : { ...current, feedback: 'choose' }
        ))
        return
      }
      setProgress((current) => submitGameAnswer(
        current,
        isCorrectComparison(selectedSign, compareQuestions[current.questionIndex].answer),
      ))
      return
    }

    const expectedAnswer = isSecret
      ? secretQuestions[progress.questionIndex].answer
      : isMystery
        ? mysteryQuestions[progress.questionIndex].answer
        : roundingQuestions[progress.questionIndex].answer
    setProgress((current) => submitGameAnswer(
      current,
      isCorrectNumericAnswer(answer, expectedAnswer),
    ))
  }

  function advance() {
    setProgress((current) => advanceGameProgress(current, total))
    setAnswer('')
    setSelectedSign(null)
  }

  function restart() {
    setProgress(createGameProgress())
    setAnswer('')
    setSelectedSign(null)
  }

  const encouragement =
    progress.score === total
      ? text.perfect
      : progress.score >= 7
        ? text.great
        : text.nice
  const wrongHint = isMystery && mysteryQuestion
    ? mysteryQuestion.hint[language]
    : isRounding
      ? text.roundingWrongHint
      : text.tryAgain

  return (
    <section className="game-screen" aria-labelledby="game-title">
      <button className="back-button" onClick={onBack}>{text.back}</button>
      {completed ? (
        <div className="game-panel result-panel">
          <span className="result-owl" aria-hidden="true">🦉🏆</span>
          <span className="game-kicker">{gameTitle}</span>
          <h1 id="game-title">{text.summary}</h1>
          <p className="result-message">{encouragement}</p>
          <div className="result-stats">
            <div><strong>{progress.score}/{total}</strong><span>{text.correctCount}</span></div>
            <div><strong>{Math.round((progress.score / total) * 100)}%</strong><span>{text.accuracy}</span></div>
          </div>
          <button className="button button-primary restart-button" onClick={restart}>
            {text.playAgain}
          </button>
        </div>
      ) : (
        <div className="game-panel">
          <div className="game-panel-top">
            <div>
              <span className="game-kicker">{gameTitle}</span>
              <h1 id="game-title">{gameTitle}</h1>
            </div>
            <div className="score-pill">⭐ {text.score}: {progress.score}</div>
          </div>
          <div className="progress-label">
            <span>{text.question} {progress.questionIndex + 1} {text.of} {total}</span>
            <span>{Math.round(percent)}%</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label={text.question}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={progressCount}
          >
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <form onSubmit={checkAnswer}>
            <div className="question-card">
              <span className="question-decoration" aria-hidden="true">✨</span>
              {isCompare ? (
                <>
                  <p className="question-prompt">{text.compareHint}</p>
                  <div className="compare-expression">
                    <span>{compareQuestions[progress.questionIndex].left}</span>
                    <span className="compare-versus">?</span>
                    <span>{compareQuestions[progress.questionIndex].right}</span>
                  </div>
                  <p className="answer-label">{text.choose}</p>
                  <div className="sign-options" role="group" aria-label={text.chooseSign}>
                    {(['>', '<', '='] as const).map((sign) => (
                      <button
                        key={sign}
                        type="button"
                        className={selectedSign === sign ? 'sign-button selected' : 'sign-button'}
                        onClick={() => {
                          setSelectedSign(sign)
                          setProgress((current) => (
                            current.feedback === 'correct'
                              ? current
                              : { ...current, feedback: null }
                          ))
                        }}
                        disabled={progress.feedback === 'correct'}
                        aria-pressed={selectedSign === sign}
                      >
                        {sign}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {isSecret && (
                    <>
                      <p className="question-prompt">{text.secretHint}</p>
                      <div className="math-expression">
                        {secretQuestions[progress.questionIndex].expression}
                      </div>
                    </>
                  )}
                  {isMystery && mysteryQuestion && (
                    <>
                      <p className="question-prompt">{text.mysteryPrompt}</p>
                      {mysteryQuestion.kind === 'expression' && (
                        <div className="math-expression">{mysteryQuestion.expression}</div>
                      )}
                      {mysteryQuestion.kind === 'missingDigit' && (
                        <div className="compare-expression mystery-digit-expression">
                          <span>{mysteryQuestion.left}</span>
                          <span className="compare-versus">{mysteryQuestion.operator}</span>
                          <span className="missing-digit-number" aria-label={text.missingDigitLabel}>
                            {mysteryQuestion.rightPrefix}
                            <span className="missing-digit" aria-hidden="true">?</span>
                            {mysteryQuestion.rightSuffix}
                          </span>
                        </div>
                      )}
                      {mysteryQuestion.kind === 'sequence' && (
                        <div className="number-sequence" aria-label={text.sequenceLabel}>
                          {[...mysteryQuestion.before, '?', ...mysteryQuestion.after].map((value, index) => (
                            <span className="sequence-item" key={`${index}-${value}`}>
                              {index > 0 && <span className="sequence-arrow" aria-hidden="true">→</span>}
                              <span className={value === '?' ? 'sequence-value missing' : 'sequence-value'}>
                                {value}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                  {isRounding && roundingQuestion && (
                    <>
                      <p className="question-prompt">{text.roundingPrompt}</p>
                      <div className="math-expression rounding-number">
                        {formatNumberWithSpaces(roundingQuestion.value)}
                      </div>
                      <p className="rounding-instruction">
                        {roundingInstructions[roundingQuestion.place]}
                      </p>
                    </>
                  )}
                  <label className="answer-label" htmlFor="student-answer">
                    {text.answerLabel}
                  </label>
                  <input
                    id="student-answer"
                    className="number-input"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={mysteryQuestion?.kind === 'missingDigit' ? 1 : undefined}
                    value={answer}
                    onChange={(event) => {
                      setAnswer(event.target.value)
                      setProgress((current) => (
                        current.feedback === 'correct'
                          ? current
                          : { ...current, feedback: null }
                      ))
                    }}
                    disabled={progress.feedback === 'correct'}
                    aria-describedby="game-feedback"
                  />
                </>
              )}
            </div>
            <div
              id="game-feedback"
              className={`feedback-message ${progress.feedback ?? ''}`}
              role="status"
              aria-live="polite"
            >
              {progress.feedback === 'correct'
                ? text.correct
                : progress.feedback === 'wrong'
                  ? wrongHint
                  : progress.feedback === 'choose'
                    ? text.chooseSign
                    : ''}
            </div>
            {progress.feedback === 'correct' ? (
              <button
                key="next-question"
                className="button button-primary submit-button"
                type="button"
                onClick={advance}
              >
                {text.next}
              </button>
            ) : (
              <button
                key="check-answer"
                className="button button-primary submit-button"
                type="submit"
              >
                {isRounding ? text.roundingCheck : text.check}
              </button>
            )}
          </form>
        </div>
      )}
    </section>
  )
}
