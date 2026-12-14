import { useState } from 'react'
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react'

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill out your name, email address, and message.')
      return
    }
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
            Get in Touch
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Contact & Info
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Have a class note, project question, or message to share? Send a note below or reach
            out directly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Direct Details
            </h3>

            <div className="flex items-start gap-3 text-sm">
              <Mail className="mt-0.5 h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">School Email</p>
                <a
                  href={`mailto:${profile.schoolEmail}`}
                  className="text-slate-600 hover:text-[#0284C7] dark:text-slate-300 dark:hover:text-[#22D3EE]"
                >
                  {profile.schoolEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Phone className="mt-0.5 h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Phone</p>
                <p className="text-slate-600 dark:text-slate-300">{profile.phone}</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#0284C7] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#0284C7] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#0284C7] dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>
            )}

            {submitted && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Message drafted! You can also email {profile.schoolEmail} directly.</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-[#22D3EE] dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}