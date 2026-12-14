import { useEffect, useState } from 'react'
import { Images, X } from 'lucide-react'

const galleryCategories = ['All', 'School & Projects', 'Workspace & Setup', 'Hobbies & Life']

export default function Gallery({ items }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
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

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="gallery"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
              Photo Collection
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Picture Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery photos">
            {galleryCategories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#0284C7] text-white dark:bg-[#22D3EE] dark:text-slate-950'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#0284C7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#22D3EE]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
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

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0284C7] dark:text-[#22D3EE]">
                    <Images className="h-3.5 w-3.5" />
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {item.caption}
                  </p>
                </div>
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
                <div>
                  <span className="text-xs font-semibold text-[#0284C7] dark:text-[#22D3EE]">
                    {activePhoto.category}
                  </span>
                  <h3
                    id="gallery-modal-title"
                    className="text-base font-bold text-slate-900 dark:text-white"
                  >
                    {activePhoto.title}
                  </h3>
                </div>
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
                className="max-h-[65vh] w-full bg-slate-950 object-contain"
              />

              <p className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}