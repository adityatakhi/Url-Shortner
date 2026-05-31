
import React from 'react'
import UrlForm from '../components/UrlForm'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.35),transparent_46%)]" />
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <section className="space-y-8">
              <div className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-indigo-100 ring-1 ring-white/10">
                Fast • Clean • Secure
              </div>
              <div className="space-y-6">
                <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Shorten your links instantly with a beautiful, easy-to-use interface.
                </h1>
                <p className="max-w-xl text-base leading-8 text-slate-300">
                  Create shareable short URLs, track click counts, and manage your links from one clean dashboard.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-semibold text-white">Instant shortening</h3>
                  <p className="mt-2 text-sm text-slate-300">Paste any URL and get a short link in seconds.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-semibold text-white">Copy with one click</h3>
                  <p className="mt-2 text-sm text-slate-300">Quickly copy your shortened URL and share it anywhere.</p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-indigo-950/20">
              <div className="mb-6">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-indigo-300">Start shortening</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Enter your URL and go live in a click.</h2>
              </div>
              <div className="space-y-6">
                <UrlForm />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage