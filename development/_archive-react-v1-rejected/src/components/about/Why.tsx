import { ABOUT } from '../../data/content'
import { IconCheckList } from '../shared/IconCheckList'

export function Why() {
  const { why } = ABOUT
  return (
    <section className="py-9 bg-surface-tint" data-rp="about-why">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="text-left max-w-[820px] reveal">
          <h2>{why.h2}</h2>
          <p className="text-body-lg">{why.introLg}</p>
        </div>
        <IconCheckList listLead={why.listLead} items={why.items} className="mt-4" />
      </div>
    </section>
  )
}
