import { Code2, Target } from 'lucide-react'

export default function About({ profile, skillCategories }) {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
            About & Skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Learning Step by Step at {profile.section}
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.aboutSummary}
          </p>
        </div>

        <div className="mb-8 flex items-center gap-3 rounded-xl border border-sky-200/80 bg-sky-50/70 p-4 text-sm text-slate-700 dark:border-cyan-500/20 dark:bg-cyan-950/25 dark:text-slate-200">
          <Target className="h-5 w-5 shrink-0 text-[#0284C7] dark:text-[#22D3EE]" />
          <span>
            <strong>Current Focus:</strong> {profile.goal}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillCategories.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <Code2 className="h-5 w-5 text-[#0284C7] dark:text-[#22D3EE]" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm last:border-b-0 last:pb-0 dark:border-slate-800"
                  >
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#0284C7] dark:bg-slate-800 dark:text-[#22D3EE]">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}