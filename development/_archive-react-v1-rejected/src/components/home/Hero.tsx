import { LinkButton } from '../shared/Button'
import { HOME, SITE } from '../../data/content'
import { PHYSICIAN_PORTAL_URL } from '../../config'

export function Hero() {
  const { hero } = HOME
  return (
    <section className="pt-9 pb-8 bg-gradient-to-b from-white to-surface-tint" data-rp="home-hero">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-9 items-center">
        <div className="reveal">
          <h1>{hero.h1}</h1>
          {hero.paragraphs.map((p, i) => (
            <p key={i} className="text-body-lg">{p}</p>
          ))}
          <div className="flex flex-wrap gap-4 mt-6 max-[640px]:flex-col max-[640px]:items-stretch">
            <LinkButton variant="primary" href={PHYSICIAN_PORTAL_URL} target="_blank" rel="noopener">
              {hero.primaryCta}
            </LinkButton>
            <LinkButton variant="outline" href={SITE.phoneHref}>
              {hero.secondaryCta}
            </LinkButton>
          </div>
        </div>
        <div className="relative rounded-lg overflow-hidden shadow-lg reveal order-first lg:order-none">
          <img src={hero.image} alt={hero.imageAlt} className="w-full h-full object-cover aspect-[4/3]" />
          <div className="absolute bottom-5 left-5 bg-white rounded-md py-3 px-4 shadow-md flex items-center gap-3">
            <img src={hero.badgeImage} alt={hero.badgeAlt} className="h-[34px] w-auto" />
            <span className="font-ui text-[0.75rem] font-bold text-ink-900 leading-[1.3]">
              {hero.badgeText.split('\n').map((line, i, arr) => (
                <span key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
