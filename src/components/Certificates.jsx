import { useState } from 'react'
import { Award, ExternalLink, X } from 'lucide-react'

export default function Certificates({ certificates }) {
  const [selectedIssuer, setSelectedIssuer] = useState('All')
  const [activeCert, setActiveCert] = useState(null)

  const issuers = [
    'All',
    ...Array.from(new Set(certificates.map((c) => c.issuer).filter(Boolean))),
  ]

  const visibleCerts =
    selectedIssuer === 'All'
      ? certificates
      : certificates.filter((c) => c.issuer === selectedIssuer)

  const isCredentialUrl =
    activeCert?.credentialId &&
    (activeCert.credentialId.startsWith('http://') ||
      activeCert.credentialId.startsWith('https://'))

  return (
    <section
      id="certificates"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              Credentials
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Certificates ({visibleCerts.length})
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {issuers.map((issuer) => {
              const active = selectedIssuer === issuer
              return (
                <button
                  key={issuer}
                  type="button"
                  onClick={() => setSelectedIssuer(issuer)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0284C7] text-white dark:bg-[#22D3EE] dark:text-slate-950'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#22D3EE]'
                  }`}
                >
                  {issuer}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-[#0284C7] dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-[#22D3EE]"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0284C7] dark:text-[#22D3EE]">
                    {cert.issuer}
                  </span>
                  <Award className="h-4 w-4 text-slate-400" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>{cert.date}</span>
                <span className="font-semibold text-[#0284C7] dark:text-[#22D3EE]">
                  Details
                </span>
              </div>
            </button>
          ))}
        </div>

        {activeCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#22D3EE]">
                    {activeCert.issuer}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label="Close certificate details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  <strong className="text-slate-900 dark:text-white">Date:</strong>{' '}
                  {activeCert.date}
                </p>
                {activeCert.credentialId && (
                  <p className="break-all">
                    <strong className="text-slate-900 dark:text-white">
                      Credential:
                    </strong>{' '}
                    {isCredentialUrl ? (
                      <a
                        href={activeCert.credentialId}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
                      >
                        <span>Open Statement of Accomplishment</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      activeCert.credentialId
                    )}
                  </p>
                )}
                {activeCert.file && (
                  <p className="break-all">
                    <strong className="text-slate-900 dark:text-white">File:</strong>{' '}
                    <a
                      href={activeCert.file}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:underline dark:text-[#22D3EE]"
                    >
                      <span>Open Certificate PDF</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </p>
                )}
                {activeCert.notes && (
                  <p>
                    <strong className="text-slate-900 dark:text-white">Notes:</strong>{' '}
                    {activeCert.notes}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}