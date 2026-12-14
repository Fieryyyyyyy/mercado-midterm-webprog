import { useState } from 'react'
import { FolderGit2, ExternalLink } from 'lucide-react'

const FILTERS = ['All', 'Subject Project', 'Personal Project']

export default function Projects({ projects }) {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filteredProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((item) => item.category === selectedFilter)

  const subjectProjects = filteredProjects.filter(
    (item) => item.category === 'Subject Project'
  )
  const personalProjects = filteredProjects.filter(
    (item) => item.category === 'Personal Project'
  )

  const renderProjectCard = (project) => (
    <article
      key={project.id}
      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-semibold text-[#0284C7] dark:bg-cyan-950/50 dark:text-[#22D3EE]">
            {project.course || project.category}
          </span>
          <FolderGit2 className="h-4 w-4 text-slate-400" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {project.files && (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Files: {project.files}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
          >
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  )

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              Projects Showcase
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Subject and Personal Builds
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0284C7] text-white dark:bg-[#22D3EE] dark:text-slate-950'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#22D3EE]'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-12">
          {subjectProjects.length > 0 && (
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Subject Projects
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {subjectProjects.map(renderProjectCard)}
              </div>
            </div>
          )}

          {personalProjects.length > 0 && (
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Personal Projects
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {personalProjects.map(renderProjectCard)}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}