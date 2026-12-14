import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import GitHubRepos from './components/GitHubRepos'
import Certificates from './components/Certificates'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import {
  profileData,
  skillCategories,
  projectsData,
  certificatesData,
  galleryData,
} from './data/portfolioData'

const THEME_STORAGE_KEY = 'mercado_portfolio_theme'

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      return saved === 'light' || saved === 'dark' ? saved : 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#0F172A] dark:text-[#F8FAFC]"
    >
      <Navbar profile={profileData} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero profile={profileData} />
        <About profile={profileData} skillCategories={skillCategories} />
        <Projects projects={projectsData} />
        <GitHubRepos username={profileData.githubUsername} />
        <Certificates certificates={certificatesData} />
        <Gallery items={galleryData} />
        <Contact profile={profileData} />
      </main>
      <Footer profile={profileData} />
    </div>
  )
}