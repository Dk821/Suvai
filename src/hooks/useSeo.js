import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../data/site'

const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value)

export function useSeo(title, description) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = title ? `${title} | ${site.name}, Salem` : `${site.name} | Wedding Caterers in Salem, Tamil Nadu`
    document.title = full
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', full)
    set('meta[property="og:description"]', 'content', description)
    if (site.siteUrl) {
      set('link[rel="canonical"]', 'href', site.siteUrl + pathname)
      set('meta[property="og:url"]', 'content', site.siteUrl + pathname)
    }
  }, [title, description, pathname])
}
