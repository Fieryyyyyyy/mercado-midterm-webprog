import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

export default function Gallery({ items }) {
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    if (!activePhoto) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePhoto(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePhoto])

  return (
    <section
      id="gallery"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
            Photo Collection
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Picture Gallery
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-[#0284C7] dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-[#22D3EE]"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {activePhoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <h3
                  id="gallery-modal-title"
                  className="text-base font-bold text-slate-900 dark:text-white"
                >
                  {activePhoto.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close photo preview"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[70vh] w-full bg-slate-950 object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}