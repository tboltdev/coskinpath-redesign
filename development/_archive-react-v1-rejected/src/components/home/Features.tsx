import { Icon } from '../icons/Icon'
import { RichText } from '../shared/RichText'
import { HOME } from '../../data/content'

export function Features() {
  const { features } = HOME
  return (
    <section className="py-9" data-rp="home-features">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="max-w-[760px] mx-auto mb-7 text-center reveal">
          <h2>{features.h2}</h2>
          <p>{features.intro}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          {features.items.map((item) => (
            <div key={item.title} className="flex gap-4 reveal">
              <div className="w-12 h-12 rounded-full bg-surface-tint text-plum-700 flex items-center justify-center flex-shrink-0">
                <Icon name={item.icon} className="text-[1.375rem]" />
              </div>
              <div>
                <h3 className="text-[1.125rem] mb-2">{item.title}</h3>
                <RichText as="p" className="text-[0.9375rem]" text={item.body} />
                {item.media && (
                  <div className="flex gap-3 items-center mt-3">
                    <img src={item.media.image} alt={item.media.name} className="w-11 h-11 rounded-full object-cover border-2 border-plum-300" />
                    <span className="font-ui text-[0.75rem] font-bold text-plum-700">{item.media.name}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
