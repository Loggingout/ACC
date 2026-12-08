import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Depends on pathname only so in-page hash links (TOC anchors) keep their position
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
