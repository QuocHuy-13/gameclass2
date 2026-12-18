import type { Language } from '../content'
import { copy } from '../content'

interface AboutProps {
  language: Language
}

export default function About({ language }: AboutProps) {
  const text = copy[language]

  return (
    <section id="about" className="about-card" aria-labelledby="about-title">
      <div>
        <span className="about-eyebrow">🌈 {language === 'vi' ? 'CÙNG HỌC MỖI NGÀY' : 'LEARN A LITTLE EVERY DAY'}</span>
        <h2 id="about-title">{text.aboutTitle}</h2>
        <p>{text.aboutText}</p>
        <p className="about-english">{text.aboutEnglish}</p>
        <p className="about-closing">{text.aboutClosing}</p>
      </div>
      <div className="about-art" aria-hidden="true">🎒📚🦉</div>
    </section>
  )
}
