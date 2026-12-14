import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ profile, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur dark:border-slate-800 dark:bg-[#0F172A]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          {profile.shortName}
          <span className="ml-1.5 text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#22D3EE]">
            {profile.section}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#0284C7] dark:text-slate-300 dark:hover:text-[#22D3EE]"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#22D3EE]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#0284C7]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#22D3EE]" />
            ) : (
              <Moon className="h-4 w-4 text-[#0284C7]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
          >
            {menuOpen ? (
              <>
                <X className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-4 shadow-md dark:border-slate-800 dark:bg-[#0F172A] md:hidden"
        >
          <ul className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-sky-50 hover:text-[#0284C7] dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-[#22D3EE]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}