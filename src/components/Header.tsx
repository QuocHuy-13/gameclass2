import type { Language } from '../content'
import { copy } from '../content'

interface HeaderProps {
  language: Language
  onLanguageChange: (language: Language) => void
}

export default function Header({ language, onLanguageChange }: HeaderProps) {
  const text = copy[language]
  const links = [
    ['home', text.navHome],
    ['games', text.navGames],
    ['vocab', text.navVocab],
    ['about', text.navAbout],
  ]

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#home" aria-label="Lớp 4 Vui Học — home">
          <span className="brand-mark" aria-hidden="true">🦉</span>
          <span>Lớp 4 Vui Học</span>
        </a>
        <nav className="main-nav" aria-label={language === 'vi' ? 'Điều hướng' : 'Navigation'}>
          {links.map(([target, label]) => (
            <a key={target} href={`#${target}`}>{label}</a>
          ))}
        </nav>
        <div className="language-switch" aria-label="Language">
          <button
            className={language === 'vi' ? 'language-button selected' : 'language-button'}
            onClick={() => onLanguageChange('vi')}
            aria-pressed={language === 'vi'}
          >
            VI
          </button>
          <button
            className={language === 'en' ? 'language-button selected' : 'language-button'}
            onClick={() => onLanguageChange('en')}
            aria-pressed={language === 'en'}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  )
}
