import { useState } from 'react'
import type { Language } from '../content'
import { copy, vocabulary } from '../content'

interface VocabularyProps {
  language: Language
}

export default function Vocabulary({ language }: VocabularyProps) {
  const text = copy[language]
  const [speechMessage, setSpeechMessage] = useState('')

  function speak(word: string) {
    if (!('speechSynthesis' in window)) {
      setSpeechMessage(text.speakUnsupported)
      return
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(word)
    const voices = window.speechSynthesis.getVoices()
    utterance.voice =
      voices.find((voice) => voice.lang.toLowerCase() === 'en-us') ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en-')) ??
      null
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    utterance.pitch = 1.05
    window.speechSynthesis.speak(utterance)
    setSpeechMessage(`${text.speaking} ${word}`)
  }

  return (
    <section id="vocab" className="section vocabulary-section" aria-labelledby="vocab-title">
      <div className="section-head">
        <div>
          <h2 id="vocab-title">{text.vocabTitle}</h2>
          <p>{text.vocabSubtitle}</p>
        </div>
        <span className="section-count">{text.vocabCount}</span>
      </div>
      <div className="vocabulary-grid">
        {vocabulary.map((item) => (
          <article className="vocabulary-card" key={item.word}>
            <span className="vocabulary-symbol" aria-hidden="true">{item.symbol}</span>
            <strong>{item.word}</strong>
            <small>{item.vi}</small>
            <button
              className="speak-button"
              onClick={() => speak(item.word)}
              aria-label={`${language === 'vi' ? 'Nghe' : 'Listen to'} ${item.word}`}
            >
              🔊 {language === 'vi' ? 'Nghe' : 'Listen'}
            </button>
          </article>
        ))}
      </div>
      <p className="speech-status" aria-live="polite">{speechMessage}</p>
    </section>
  )
}
