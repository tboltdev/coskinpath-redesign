import { ABOUT } from '../../data/content'
import { RichText } from '../shared/RichText'
import { IconCheckList } from '../shared/IconCheckList'

export function Laboratory() {
  const { laboratory } = ABOUT
  return (
    <section className="py-9 bg-surface-tint" data-rp="about-laboratory">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 items-center reveal">
          <div>
            <h2>{laboratory.h2}</h2>
            {laboratory.paragraphs.map((p, i) => (
              <RichText key={i} as="p" text={p} />
            ))}
          </div>
          <div className="rounded-lg overflow-hidden shadow-md relative h-full min-h-[320px]">
            <img src={laboratory.image} alt={laboratory.imageAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-900/[0.82] to-transparent text-white pt-6 px-5 pb-4 font-ui text-caption font-bold">
              {laboratory.caption}
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h3>{laboratory.highlightsH3}</h3>
          <IconCheckList items={laboratory.highlights} className="mt-5" />
        </div>
      </div>
    </section>
  )
}
