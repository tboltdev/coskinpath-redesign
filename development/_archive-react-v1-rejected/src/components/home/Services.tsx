import { HOME } from '../../data/content'
import { ServiceCard } from './ServiceCard'

export function Services() {
  const { services } = HOME
  return (
    <section className="py-9 bg-surface-tint" data-rp="home-services">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="max-w-[760px] mx-auto mb-7 text-center reveal">
          <h2>{services.h2}</h2>
          <p>{services.intro}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.cards.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
