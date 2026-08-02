import { HOME } from '../../data/content'
import { IconCheckList } from '../shared/IconCheckList'

export function FirstSection() {
  const { firstSection } = HOME
  return (
    <section className="py-9" data-rp="home-first">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 items-center reveal">
          <div>
            <h2>{firstSection.h2}</h2>
            {firstSection.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="rounded-lg overflow-hidden shadow-md relative h-full min-h-[320px]">
            {firstSection.isPlaceholderPhoto && (
              <span className="absolute top-3 right-3 bg-white/92 text-ink-900 font-ui text-[0.6875rem] font-bold uppercase tracking-[0.04em] py-[6px] px-[10px] rounded-full z-[2]">
                Placeholder photography
              </span>
            )}
            <img
              src={firstSection.image}
              alt={firstSection.imageAlt}
              className={'w-full h-full object-cover' + (firstSection.isPlaceholderPhoto ? ' photo-tinted' : '')}
            />
          </div>
        </div>
        <div className="mt-8">
          <IconCheckList listLead={firstSection.listLead} items={firstSection.items} />
        </div>
      </div>
    </section>
  )
}
