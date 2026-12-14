import { FolderGit2, Download, ExternalLink } from 'lucide-react'

export default function Projects({ projects }) {
  const subjectProjects = projects.filter((p) => p.category === 'Subject Project')
  const personalProjects = projects.filter((p) => p.category === 'Personal Project')

  const renderCard = (project) => (
    <article
      key={project.id}
      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0284C7] dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-[#22D3EE]"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0284C7] dark:text-[#22D3EE]">
            {project.course}
          </span>
          <FolderGit2 className="h-4 w-4 text-slate-400" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {(project.repoUrl || project.downloadUrl || project.demoUrl) && (
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3.5 text-xs font-semibold dark:border-slate-800">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0284C7] hover:underline dark:text-[#22D3EE]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.downloadUrl && (
            <a
              href={project.downloadUrl}
              download
              className="inline-flex items-center gap-1.5 text-[#0284C7] hover:underline dark:text-[#22D3EE]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download ZIP</span>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0284C7] hover:underline dark:text-[#22D3EE]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  )

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
        <div>
          <div className="mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              Coursework
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Subject Projects
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjectProjects.map(renderCard)}
          </div>
        </div>

        <div>
          <div className="mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              Practice & Scripts
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Personal Projects
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {personalProjects.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  )
}