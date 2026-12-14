import { ArrowRight, Mail, GraduationCap } from 'lucide-react'
import heroImage from '../assets/hero.png'

export default function Hero({ profile }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#0284C7] dark:border-cyan-500/30 dark:bg-cyan-950/40 dark:text-[#22D3EE]">
            <GraduationCap className="h-4 w-4" />
            <span>{profile.school} | Section {profile.section}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {profile.fullName}
            </h1>
            <p className="text-lg font-semibold text-[#0284C7] dark:text-[#22D3EE]">
              {profile.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.heroSummary}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:bg-[#22D3EE] dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
            >
              <Mail className="h-4 w-4" />
              <span>Send Message</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <img
              src={heroImage}
              alt={`${profile.shortName} portfolio banner`}
              className="h-64 w-full rounded-xl object-cover sm:h-72"
            />
            <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Goal: {profile.goal}</span>
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}