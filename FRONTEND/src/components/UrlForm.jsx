import React, { useState } from 'react'
import { createShortUrl } from '../api/shortUrl.api'
import { useSelector } from 'react-redux'
import { queryClient } from '../main'

const UrlForm = () => {
  const [url, setUrl] = useState('https://www.google.com')
  const [shortUrl, setShortUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(null)
  const [customSlug, setCustomSlug] = useState('')
  const { isAuthenticated } = useSelector((state) => state.auth)

  const handleSubmit = async (event) => {
    event?.preventDefault()
    try {
      const shortUrl = await createShortUrl(url, customSlug)
      setShortUrl(shortUrl)
      queryClient.invalidateQueries({ queryKey: ['userUrls'] })
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl)
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="url" className="block text-sm font-medium text-slate-200 mb-2">
          Enter your URL
        </label>
        <input
          type="url"
          id="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://example.com"
          required
          className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-slate-100 shadow-inner outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
        />
      </div>
      {isAuthenticated && (
        <div>
          <label htmlFor="customSlug" className="block text-sm font-medium text-slate-200 mb-2">
            Custom URL (optional)
          </label>
          <input
            type="text"
            id="customSlug"
            value={customSlug}
            onChange={(event) => setCustomSlug(event.target.value)}
            placeholder="custom-slug"
            className="w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-slate-100 shadow-inner outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
          />
        </div>
      )}
      <button
        type="submit"
        className="w-full rounded-3xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-sky-300"
      >
        Shorten URL
      </button>
      {error && (
        <div className="rounded-3xl bg-red-100/90 px-4 py-3 text-sm text-red-800 shadow-sm">
          {error}
        </div>
      )}
      {shortUrl && (
        <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4 shadow-inner">
          <h2 className="text-lg font-semibold text-slate-100 mb-3">Your shortened URL</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              readOnly
              value={shortUrl}
              className="flex-1 rounded-3xl border border-slate-700/80 bg-slate-800/95 px-4 py-3 text-slate-100 outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`rounded-3xl px-5 py-3 text-sm font-semibold transition ${copied ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-200 text-slate-900 hover:bg-slate-300'}`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </form>
  )
}

export default UrlForm