import { useEffect, useState } from 'react'
import { GitBranch, Star, ExternalLink } from 'lucide-react'

export default function GitHubRepos({ username }) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadRepos() {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        )
        if (!res.ok) {
          throw new Error(`GitHub API returned status ${res.status}`)
        }
        const data = await res.json()
        if (!ignore) {
          setRepos(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Could not load public repositories.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    if (username) {
      loadRepos()
    } else {
      setLoading(false)
    }

    return () => {
      ignore = true
    }
  }, [username])

  return (
    <section
      id="github"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              GitHub Activity
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Public Repositories (@{username})
            </h2>
          </div>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
          >
            <span>Open GitHub Profile</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {loading && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Loading repositories from GitHub...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
            Unable to load live repositories right now ({error}). You can still visit{' '}
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline"
            >
              github.com/{username}
            </a>
            .
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No public repositories found for @{username}.
          </p>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                    <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
                      {repo.name}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {repo.description || 'Repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{repo.language || 'Code'}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stargazers_count}
                    </span>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}