import { NavLink } from 'react-router-dom'
import { Icon } from '../icons/Icon'
import { LinkButton } from '../shared/Button'
import { NAV_ITEMS, SITE } from '../../data/content'
import { PHYSICIAN_PORTAL_URL } from '../../config'

export function Footer() {
  return (
    <footer className="bg-footer text-white/75 pt-8 pb-5">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-6 lg:gap-7 pb-7 border-b border-white/10">
          <div>
            <NavLink to="/" aria-label="Colorado Skin Pathology — home" className="inline-block mb-4">
              <img src={SITE.logoWhiteUrl} alt={SITE.name} className="h-[38px] w-auto" />
            </NavLink>
            <p className="text-[0.9375rem] leading-[1.7] text-white/75">{SITE.tagline}</p>
            <div className="flex gap-3 mt-4">
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener"
                aria-label="Colorado Skin Pathology on Facebook"
                className="w-[38px] h-[38px] rounded-full border border-white/25 flex items-center justify-center transition-colors duration-base ease-in-out hover:bg-garnet-700 hover:border-garnet-700"
              >
                <Icon name="fb" />
              </a>
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener"
                aria-label="Colorado Skin Pathology on LinkedIn"
                className="w-[38px] h-[38px] rounded-full border border-white/25 flex items-center justify-center transition-colors duration-base ease-in-out hover:bg-garnet-700 hover:border-garnet-700"
              >
                <Icon name="in" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-ui text-[0.8125rem] uppercase tracking-[0.06em] mb-4">Contact</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex gap-3 items-start">
                <Icon name="pin" className="text-plum-300 mt-[3px]" />
                <span className="text-[0.9375rem] text-white/75">
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
              <li className="flex gap-3 items-start">
                <Icon name="phone" className="text-plum-300 mt-[3px]" />
                <a href={SITE.phoneHref} className="text-[0.9375rem] text-white/75 transition-colors duration-base ease-in-out hover:text-plum-300">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <Icon name="fax" className="text-plum-300 mt-[3px]" />
                <span className="text-[0.9375rem] text-white/75">{SITE.faxDisplay}</span>
              </li>
              <li className="flex gap-3 items-start">
                <Icon name="mail" className="text-plum-300 mt-[3px]" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[0.9375rem] text-white/75 transition-colors duration-base ease-in-out hover:text-plum-300"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-ui text-[0.8125rem] uppercase tracking-[0.06em] mb-4">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.placeholder ? (
                    <a href={item.href} className="text-[0.9375rem] text-white/75 transition-colors duration-base ease-in-out hover:text-plum-300">
                      {item.label}
                    </a>
                  ) : (
                    <NavLink to={item.href} className="text-[0.9375rem] text-white/75 transition-colors duration-base ease-in-out hover:text-plum-300">
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-ui text-[0.8125rem] uppercase tracking-[0.06em] mb-4">Physicians</h4>
            <p className="text-[0.9375rem] leading-[1.7] text-white/75">Submit a case or check results through the LigoLab physician portal.</p>
            <LinkButton variant="outline-on-dark" href={PHYSICIAN_PORTAL_URL} target="_blank" rel="noopener" className="mt-4">
              Physician Portal
            </LinkButton>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-5 text-[0.8125rem] text-white/55">
          <span>&copy; {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</span>
          <a href="#" className="transition-colors duration-base ease-in-out hover:text-white">
            Accessibility Statement
          </a>
        </div>
      </div>
    </footer>
  )
}
