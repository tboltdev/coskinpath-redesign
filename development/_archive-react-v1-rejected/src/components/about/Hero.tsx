import { ABOUT } from '../../data/content'

export function Hero() {
  const { hero } = ABOUT
  return (
    <section className="pt-9 pb-8 bg-gradient-to-b from-white to-surface-tint" data-rp="about-hero">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-9 items-center">
        <div className="reveal">
          <h1>{hero.h1}</h1>
          {hero.paragraphsLg.map((p, i) => (
            <p key={i} className="text-body-lg">{p}</p>
          ))}
          <p>{hero.paragraph}</p>
        </div>
        <div className="relative rounded-lg overflow-hidden shadow-lg reveal order-first lg:order-none">
          {hero.isPlaceholderPhoto && (
            <span className="absolute top-3 right-3 bg-white/92 text-ink-900 font-ui text-[0.6875rem] font-bold uppercase tracking-[0.04em] py-[6px] px-[10px] rounded-full z-[2]">
              Placeholder photography
            </span>
          )}
          <img
            src={hero.image}
            alt={hero.imageAlt}
            className={'w-full h-full object-cover aspect-[4/3]' + (hero.isPlaceholderPhoto ? ' photo-tinted' : '')}
          />
        </div>
      </div>
    </section>
  )
}
