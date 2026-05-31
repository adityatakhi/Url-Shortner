import React from 'react'
import UrlForm from '../components/UrlForm'
import UserUrl from '../components/UserUrl'

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <div className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-r from-indigo-700 via-sky-600 to-cyan-500 p-10 text-white shadow-2xl shadow-slate-400/20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-100">Dashboard</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Manage your links with confidence.</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-100/90">
              Create shortened URLs, view your recent links, and copy shareable links with a single click.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/80">
            <UrlForm />
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/80">
            <UserUrl />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage