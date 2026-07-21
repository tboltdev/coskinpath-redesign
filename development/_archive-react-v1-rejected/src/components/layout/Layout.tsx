import { ReactNode, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { IconSprite } from '../icons/IconSprite'
import { ResponsivePreview } from '../ResponsivePreview'
import { CommentLayer } from '../../review/CommentLayer'

interface LayoutProps {
  children: ReactNode
}

// Scroll-reveal — matches design/html's IntersectionObserver script 1:1 (same
// threshold/rootMargin). Individual sections/cards carry the `.reveal` class
// (see src/components/{home,about}/*), this hook just observes them and adds
// `.is-visible` on entry. Respects prefers-reduced-motion via the CSS in
// index.css (which forces opacity/transform to the resting state).
function useScrollReveal() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    if (!('IntersectionObserver' in window)) return
    const revealEls = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealEls.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    revealEls.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout({ children }: LayoutProps) {
  useScrollReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <IconSprite />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ResponsivePreview />
      {import.meta.env.DEV && <CommentLayer />}
    </>
  )
}
