import { useState } from 'react'
import type { GameId } from './games/types'
import type { Language } from './content'
import { copy } from './content'
import About from './components/About'
import GameLibrary from './components/GameLibrary'
import GameScreen from './components/GameScreen'
import Header from './components/Header'
import Hero from './components/Hero'
import Vocabulary from './components/Vocabulary'

export default function App() {
  const [language, setLanguage] = useState<Language>('vi')
  const [activeGame, setActiveGame] = useState<GameId | null>(null)
  const text = copy[language]

  function showLibrary() {
    setActiveGame(null)
    window.setTimeout(() => {
      document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })
    }, 0)
  }

  return (
    <>
      <Header language={language} onLanguageChange={setLanguage} />
      <main className="shell" id="home">
        {activeGame ? (
          <GameScreen
            key={activeGame}
            game={activeGame}
            language={language}
            onBack={showLibrary}
          />
        ) : (
          <>
            <Hero language={language} />
            <GameLibrary language={language} onPlay={setActiveGame} />
            <Vocabulary language={language} />
            <About language={language} />
          </>
        )}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} {text.footer}</footer>
    </>
  )
}
