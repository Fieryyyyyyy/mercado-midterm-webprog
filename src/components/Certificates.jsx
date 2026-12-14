import { useState } from 'react'
import { Mail, Phone, Github, Send, CheckCircle2 } from 'lucide-react'

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill out your name, email, and message.')
      return
    }
    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7] dark:text-[#22D3EE]">
            Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Reach out for {profile.section} coursework questions, project notes, or connecting on GitHub.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${profile.schoolEmail}`}
                  className="flex items-center gap-3 text-slate-700 hover:text-[#0284C7] dark:text-slate-200 dark:hover:text-[#22D3EE]"
                >
                  <Mail className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                  <span>{profile.schoolEmail}</span>
                </a>

                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                  <Phone className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                  <span>{profile.phone}</span>
                </div>

                <a
                  href={`https://github.com/${profile.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-700 hover:text-[#0284C7] dark:text-slate-200 dark:hover:text-[#22D3EE]"
                >
                  <Github className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                  <span>github.com/{profile.githubUsername}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-[#0284C7] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-[#0284C7] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-[#0284C7] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-[#22D3EE]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              )}

              {submitted && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Message validated and ready in your session preview.</span>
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
      </div>
    </section>
  )
}