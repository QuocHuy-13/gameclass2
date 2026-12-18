import { useState } from 'react'
import type { FormEvent } from 'react'
import { compareQuestions, secretQuestions } from '../games/questions'
import { isCorrectComparison, parseStudentAnswer } from '../games/gameLogic'
import type { ComparisonSign, GameId } from '../games/types'
import type { Language } from '../content'
import { copy } from '../content'

interface GameScreenProps {
  game: GameId
  language: Language
  onBack: () => void
}

type Feedback = 'correct' | 'wrong' | 'choose' | null

export default function GameScreen({ game, language, onBack }: GameScreenProps) {
  const text = copy[language]
  const isSecret = game === 'secret'
  const total = isSecret ? secretQuestions.length : compareQuestions.length
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answer, setAnswer] = useState('')
  const [selectedSign, setSelectedSign] = useState<ComparisonSign | null>(null)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const completed = questionIndex === total
  const percent = completed ? 100 : (questionIndex / total) * 100

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (feedback === 'correct') return

    if (isSecret) {
      const submitted = parseStudentAnswer(answer)
      if (submitted === null) {
        setFeedback('wrong')
        return
      }
      if (submitted === secretQuestions[questionIndex].answer) {
        setFeedback('correct')
        setScore((current) => current + 1)
      } else {
        setFeedback('wrong')
      }
      return
    }

    if (selectedSign === null) {
      setFeedback('choose')
      return
    }
    if (isCorrectComparison(selectedSign, compareQuestions[questionIndex].answer)) {
      setFeedback('correct')
      setScore((current) => current + 1)
    } else {
      setFeedback('wrong')
    }
  }

  function advance() {
    setQuestionIndex((current) => current + 1)
    setAnswer('')
    setSelectedSign(null)
    setFeedback(null)
  }

  function restart() {
    setQuestionIndex(0)
    setScore(0)
    setAnswer('')
    setSelectedSign(null)
    setFeedback(null)
  }

  const encouragement =
    score === total
      ? text.perfect
      : score >= 7
        ? text.great
        : text.nice

  return (
    <section className="game-screen" aria-labelledby="game-title">
      <button className="back-button" onClick={onBack}>{text.back}</button>
      {completed ? (
        <div className="game-panel result-panel">
          <span className="result-owl" aria-hidden="true">🦉🏆</span>
          <span className="game-kicker">{isSecret ? text.secretTitle : text.compareTitle}</span>
          <h1 id="game-title">{text.summary}</h1>
          <p className="result-message">{encouragement}</p>
          <div className="result-stats">
            <div><strong>{score}/{total}</strong><span>{text.correctCount}</span></div>
            <div><strong>{Math.round((score / total) * 100)}%</strong><span>{text.accuracy}</span></div>
          </div>
          <button className="button button-primary restart-button" onClick={restart}>
            {text.playAgain}
          </button>
        </div>
      ) : (
        <div className="game-panel">
          <div className="game-panel-top">
            <div>
              <span className="game-kicker">{isSecret ? text.secretTitle : text.compareTitle}</span>
              <h1 id="game-title">{isSecret ? text.secretEnglish : text.compareEnglish}</h1>
            </div>
            <div className="score-pill">⭐ {text.score}: {score}</div>
          </div>
          <div className="progress-label">
            <span>{text.question} {questionIndex + 1} {text.of} {total}</span>
            <span>{Math.round(percent)}%</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label={text.question}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={questionIndex}
          >
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <form onSubmit={checkAnswer}>
            <div className="question-card">
              <span className="question-decoration" aria-hidden="true">✨</span>
              {isSecret ? (
                <>
                  <p className="question-prompt">{text.secretHint}</p>
                  <div className="math-expression">{secretQuestions[questionIndex].expression}</div>
                  <label className="answer-label" htmlFor="student-answer">
                    {language === 'vi' ? 'Đáp án của em' : 'Your answer'}
                  </label>
                  <input
                    id="student-answer"
                    className="number-input"
                    inputMode="numeric"
                    autoComplete="off"
                    value={answer}
                    onChange={(event) => {
                      setAnswer(event.target.value)
                      if (feedback !== 'correct') setFeedback(null)
                    }}
                    disabled={feedback === 'correct'}
                    aria-describedby="game-feedback"
                  />
                </>
              ) : (
                <>
                  <p className="question-prompt">{text.compareHint}</p>
                  <div className="compare-expression">
                    <span>{compareQuestions[questionIndex].left}</span>
                    <span className="compare-versus">?</span>
                    <span>{compareQuestions[questionIndex].right}</span>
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
                          if (feedback !== 'correct') setFeedback(null)
                        }}
                        disabled={feedback === 'correct'}
                        aria-pressed={selectedSign === sign}
                      >
                        {sign}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <div
              id="game-feedback"
              className={`feedback-message ${feedback ?? ''}`}
              role="status"
              aria-live="polite"
            >
              {feedback === 'correct'
                ? text.correct
                : feedback === 'wrong'
                  ? text.tryAgain
                  : feedback === 'choose'
                    ? text.chooseSign
                    : ''}
            </div>
            {feedback === 'correct' ? (
              <button className="button button-primary submit-button" type="button" onClick={advance}>
                {text.next}
              </button>
            ) : (
              <button className="button button-primary submit-button" type="submit">
                {text.check}
              </button>
            )}
          </form>
        </div>
      )}
    </section>
  )
}
