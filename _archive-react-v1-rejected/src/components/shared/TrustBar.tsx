import { Icon } from '../icons/Icon'
import { TRUST_BAR } from '../../data/content'

// Shared, identical on Home + About — DESIGN.md ".trust-bar".
export function TrustBar() {
  return (
    <section className="bg-maroon-900 text-white py-6" data-rp="trust-bar">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)] flex flex-wrap items-center justify-between gap-5 max-[640px]:flex-col max-[640px]:items-start">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {TRUST_BAR.items.map((item) => (
            <li key={item.text} className="flex items-center gap-2 font-ui text-[0.8125rem] font-bold uppercase tracking-[0.04em] text-white">
              <Icon name={item.icon} className="text-plum-300 text-base flex-shrink-0" />
              {item.text}
            </li>
          ))}
        </ul>
        <p className="font-heading italic text-[1.125rem] text-plum-300 whitespace-nowrap max-[640px]:whitespace-normal">
          &ldquo;{TRUST_BAR.quote}&rdquo;
        </p>
      </div>
    </section>
  )
}
