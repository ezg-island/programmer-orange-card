import { Code2, Moon, Palette, Sparkles, Sun } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import avatar from './assets/avatar-orange-coder.png'

const themes = [
  { id: 'clean', label: '清爽浅色', icon: Sun },
  { id: 'orange', label: '橙色程序员', icon: Sparkles },
  { id: 'midnight', label: '午夜代码', icon: Moon },
  { id: 'glass', label: '柔和玻璃', icon: Palette },
]

const skills = ['Java', 'PHP', 'Vue', 'AI 初学者', '摸鱼工程学']

function getInitialTheme() {
  if (typeof window === 'undefined') return 'clean'
  return window.localStorage.getItem('profile-theme') || 'clean'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const activeTheme = useMemo(
    () => themes.find((item) => item.id === theme) || themes[0],
    [theme],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = activeTheme.id
    window.localStorage.setItem('profile-theme', activeTheme.id)
  }, [activeTheme.id])

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <Navigation activeTheme={activeTheme} setTheme={setTheme} />
      <ProfileHero />
    </main>
  )
}

function Navigation({ activeTheme, setTheme }) {
  return (
    <nav className="site-nav" aria-label="主导航">
      <a className="brand-mark" href="#top" aria-label="程序员橙柒首页">
        <span>橙柒</span>
      </a>

      <div className="nav-actions">
        <ThemeSwitcher activeTheme={activeTheme} setTheme={setTheme} />
        <a
          className="nav-github"
          href="https://github.com/ezg-island"
          target="_blank"
          rel="noreferrer"
          aria-label="打开 GitHub ezg-island"
        >
          <Code2 size={18} aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
    </nav>
  )
}

function ThemeSwitcher({ activeTheme, setTheme }) {
  return (
    <div className="theme-switcher" aria-label="主题切换">
      {themes.map((item) => {
        const Icon = item.icon
        const active = item.id === activeTheme.id
        return (
          <button
            className="theme-button"
            type="button"
            key={item.id}
            aria-label={`切换到 ${item.label}`}
            aria-pressed={active}
            title={item.label}
            onClick={() => setTheme(item.id)}
          >
            <Icon size={17} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

function ProfileHero() {
  return (
    <section className="hero" id="top" aria-labelledby="profile-name">
      <div className="hero-copy">
        <p className="eyebrow">个人名片</p>
        <h1 id="profile-name">程序员橙柒</h1>
        <p className="role">程序员 / AI 初学者</p>
        <p className="bio">
          一条在互联网中，忙着摸鱼的混子，会点 Java、PHP、Vue。
        </p>
        <SkillPills />
        <ContactLinks />
      </div>

      <div className="hero-visual" aria-label="程序员橙柒的卡通头像">
        <div className="avatar-orbit">
          <img src={avatar} alt="Q版橙色程序员头像" />
        </div>
        <div className="code-note" aria-hidden="true">
          <span>while(true)</span>
          <strong>摸鱼中...</strong>
        </div>
      </div>
    </section>
  )
}

function SkillPills() {
  return (
    <ul className="skill-list" aria-label="技能标签">
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  )
}

function ContactLinks() {
  return (
    <div className="contact-row">
      <a
        className="primary-link"
        href="https://github.com/ezg-island"
        target="_blank"
        rel="noreferrer"
      >
        <Code2 size={20} aria-hidden="true" />
        <span>ezg-island</span>
      </a>
      <span className="status-pill">持续学习 AI</span>
    </div>
  )
}

export default App
