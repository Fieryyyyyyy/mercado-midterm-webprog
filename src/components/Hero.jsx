export default function Hero({ profile }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
            {profile.school} | {profile.section}
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {profile.fullName}
          </h1>
          <p className="text-lg font-semibold text-[#0284C7] dark:text-[#22D3EE]">
            {profile.role}
          </p>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {profile.heroSummary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-[#22D3EE] dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              View Projects
            </a>
            <a
              href="#certificates"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#0284C7] hover:text-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
            >
              View Certificates
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}