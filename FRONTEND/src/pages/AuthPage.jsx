import React, { useState } from 'react'
import LoginForm from '../components/LoginForm'
import RegisterForm from '../components/RegisterForm'

const AuthPage = () => {
  const [login, setLogin] = useState(true)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6 px-4 py-2 text-slate-100 sm:px-6">
            <p className="inline-flex rounded-full bg-sky-500/15 px-3 py-1 text-sm font-semibold text-sky-200">
              Secure link management
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Sign in or create an account to keep your links organized.</h1>
              <p className="max-w-xl text-base leading-8 text-slate-300">
                Access your dashboard, shorten URLs faster, and copy shareable links with just one click.
              </p>
            </div>
            <div className="grid gap-4 rounded-[1.5rem] bg-slate-900/70 p-6 text-slate-200">
              <div>
                <p className="font-semibold text-white">Benefits</p>
                <p className="text-sm text-slate-300">Save time with a modern UI and track your URL clicks in one place.</p>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>• Fast URL shortening</li>
                <li>• Easy copy actions</li>
                <li>• Personalized dashboard</li>
              </ul>
            </div>
          </div>
          <div className="px-4 py-2 sm:px-6">
            {login ? <LoginForm state={setLogin} /> : <RegisterForm state={setLogin} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage