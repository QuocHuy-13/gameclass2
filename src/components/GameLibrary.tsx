import type { GameId } from '../games/types'
import type { Language } from '../content'
import { copy } from '../content'

interface GameLibraryProps {
  language: Language
  onPlay: (game: GameId) => void
}

export default function GameLibrary({ language, onPlay }: GameLibraryProps) {
  const text = copy[language]
  const games: {
    id: GameId
    title: string
    translation: string
    description: string
    emoji: string
    art: string
    category: string
  }[] = [
    {
      id: 'secret',
      title: text.secretTitle,
      translation: text.secretEnglish,
      description: text.secretDescription,
      emoji: '🔐✨🧮',
      art: 'art-yellow',
      category: text.math,
    },
    {
      id: 'compare',
      title: text.compareTitle,
      translation: text.compareEnglish,
      description: text.compareDescription,
      emoji: '🟣⚖️🟠',
      art: 'art-purple',
      category: text.thinking,
    },
    {
      id: 'mystery',
      title: text.mysteryTitle,
      translation: text.mysteryEnglish,
      description: text.mysteryDescription,
      emoji: '🔎🔢✨',
      art: 'art-blue',
      category: text.thinking,
    },
    {
      id: 'rounding',
      title: text.roundingTitle,
      translation: text.roundingEnglish,
      description: text.roundingDescription,
      emoji: '🔢🎯📐',
      art: 'art-pink',
      category: text.math,
    },
  ]

  return (
    <section id="games" className="section games-section" aria-labelledby="games-title">
      <div className="section-head">
        <div>
          <h2 id="games-title">{text.gamesTitle}</h2>
          <p>{text.gamesSubtitle}</p>
        </div>
        <span className="section-count">{text.gamesCount}</span>
      </div>
      <div className="game-grid">
        {games.map((game) => (
          <article className="game-card" key={game.id}>
            <div className={`game-art ${game.art}`} aria-hidden="true">{game.emoji}</div>
            <h3>{game.title}</h3>
            <p className="game-translation">{game.translation}</p>
            <p className="game-description">{game.description}</p>
            <div className="game-card-footer">
              <button className="play-button" onClick={() => onPlay(game.id)}>
                {text.play}
              </button>
              <span className="game-category">{game.category}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
