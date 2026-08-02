import { ABOUT } from '../../data/content'
import { IconCheckList } from '../shared/IconCheckList'

export function Approach() {
  const { approach } = ABOUT
  return (
    <section className="py-9" data-rp="about-approach">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="text-left max-w-[820px] reveal">
          <h2>{approach.h2}</h2>
          <p className="text-body-lg">{approach.introLg}</p>
        </div>
        <IconCheckList listLead={approach.listLead} items={approach.items} className="mt-4" />
      </div>
    </section>
  )
}
