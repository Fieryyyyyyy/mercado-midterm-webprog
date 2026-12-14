import { ArrowUp } from 'lucide-react'

export default function Footer({ profile }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6">
        <p>
          {year} {profile.fullName} ({profile.section}). Built with React, Vite & Tailwind CSS.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  )
}