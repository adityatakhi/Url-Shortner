import React, { useState } from 'react'
import { registerUser } from '../api/user.api'
import { useDispatch } from 'react-redux'
import { login } from '../store/slice/authSlice'
import { useNavigate } from '@tanstack/react-router'

const RegisterForm = ({ state }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await registerUser(name, password, email)
      dispatch(login(data.user))
      navigate({ to: '/dashboard' })
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6 rounded-[1.6rem] bg-white p-8 shadow-2xl shadow-slate-900/10">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-semibold text-slate-900">Create an account</h2>
          <p className="text-sm text-slate-500">Start shortening links and manage your URLs securely.</p>
        </div>

        {error && (
          <div className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="name">
            Full Name
          </label>
          <input
            className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
            id="name"
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
            id="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
            id="password"
            type="password"
            placeholder="******************"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        <button
          className={`w-full rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-sky-300 ${loading ? 'cursor-not-allowed opacity-70' : ''}`}
          type="submit"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Account'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <button type="button" onClick={() => state(true)} className="font-semibold text-sky-600 hover:text-sky-700">
            Sign In
          </button>
        </p>
      </form>
    </div>
  )
}

export default RegisterForm;