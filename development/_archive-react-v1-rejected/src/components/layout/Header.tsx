import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Icon } from '../icons/Icon'
import { LinkButton } from '../shared/Button'
import { NAV_ITEMS, SITE } from '../../data/content'
import { PHYSICIAN_PORTAL_URL } from '../../config'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile nav panel is open.
  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [navOpen])

  return (
    <header
      className={
        'sticky top-0 z-[100] bg-white border-b border-border transition-shadow duration-base ease-in-out ' +
        (scrolled ? 'shadow-header' : '')
      }
    >
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)] h-header flex items-center justify-between gap-5">
        <NavLink to="/" aria-label="Colorado Skin Pathology — home" onClick={() => setNavOpen(false)} className="shrink-0">
          <img src={SITE.logoUrl} alt={SITE.name} className="h-[40px] w-auto max-w-none" />
        </NavLink>

        <nav
          id="main-nav"
          aria-label="Primary"
          className={
            'flex items-center gap-6 ' +
            'max-[860px]:fixed max-[860px]:top-[88px] max-[860px]:left-0 max-[860px]:right-0 max-[860px]:bottom-0 ' +
            'max-[860px]:bg-white max-[860px]:flex-col max-[860px]:items-stretch max-[860px]:gap-6 ' +
            'max-[860px]:px-5 max-[860px]:py-6 max-[860px]:overflow-y-auto ' +
            'max-[860px]:transition-transform max-[860px]:duration-base max-[860px]:ease-in-out ' +
            (navOpen ? 'max-[860px]:translate-x-0' : 'max-[860px]:translate-x-full')
          }
        >
          <ul className="flex items-center gap-5 max-[860px]:flex-col max-[860px]:items-start max-[860px]:gap-5">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.placeholder ? (
                  <a
                    href={item.href}
                    className="group relative inline-block whitespace-nowrap py-2 font-ui text-nav font-bold uppercase tracking-[0.06em] text-ink-900 transition-colors duration-base ease-in-out hover:text-plum-700"
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                    <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-plum-700 transition-all duration-base ease-in-out group-hover:w-full" />
                  </a>
                ) : (
                  <NavLink
                    to={item.href}
                    onClick={() => setNavOpen(false)}
                    className={({ isActive }) =>
                      'group relative inline-block whitespace-nowrap py-2 font-ui text-nav font-bold uppercase tracking-[0.06em] transition-colors duration-base ease-in-out hover:text-plum-700 ' +
                      (isActive ? 'text-garnet-700' : 'text-ink-900')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={
                            'absolute left-0 -bottom-0.5 h-0.5 bg-plum-700 transition-all duration-base ease-in-out group-hover:w-full ' +
                            (isActive ? 'w-full' : 'w-0')
                          }
                        />
                      </>
                    )}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={SITE.phoneHref}
            className="max-[860px]:hidden flex items-center gap-2 font-ui font-bold text-[0.9375rem] text-ink-900 transition-colors duration-base ease-in-out hover:text-garnet-700"
          >
            <Icon name="phone" className="text-[1.1rem] text-garnet-700" />
            {SITE.phoneDisplay}
          </a>
          <LinkButton variant="primary" href={PHYSICIAN_PORTAL_URL} target="_blank" rel="noopener">
            Physician Portal
          </LinkButton>
          <button
            className="hidden max-[860px]:block bg-none border-none p-2 cursor-pointer text-maroon-900"
            aria-expanded={navOpen}
            aria-controls="main-nav"
            aria-label="Toggle menu"
            onClick={() => setNavOpen((v) => !v)}
          >
            <Icon name={navOpen ? 'close' : 'menu'} className="w-[28px] h-[28px]" />
          </button>
        </div>
      </div>
    </header>
  )
}
