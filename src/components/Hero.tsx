import type { Language } from '../content'
import { copy } from '../content'

interface HeroProps {
  language: Language
}

export default function Hero({ language }: HeroProps) {
  const text = copy[language]

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">{text.eyebrow}</span>
        <h1 id="hero-title">
          {text.heroFirst}
          <br />
          <span>{text.heroSecond}</span>
        </h1>
        <p>{text.heroDescription}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#games">{text.explore}</a>
          <a className="button button-light" href="#vocab">{text.listen}</a>
        </div>
      </div>
      <div className="mascot-wrap" aria-label="Wise Owl mascot">
        <span className="float float-one" aria-hidden="true">⭐</span>
        <span className="float float-two" aria-hidden="true">✏️</span>
        <span className="float float-three" aria-hidden="true">💫</span>
        <div className="mascot">
          <span className="graduation-cap" aria-hidden="true">🎓</span>
          <span className="owl" aria-hidden="true">🦉</span>
        </div>
      </div>
    </section>
  )
}
