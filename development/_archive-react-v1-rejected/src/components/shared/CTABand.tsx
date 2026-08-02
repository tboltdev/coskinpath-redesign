import type { ReactNode } from 'react'

interface CTABandProps {
  h2: string
  body: string
  children: ReactNode
  dataRp?: string
}

// Shared final-CTA band — DESIGN.md ".cta-band". Home renders two buttons,
// About renders one; callers pass the buttons as children.
export function CTABand({ h2, body, children, dataRp }: CTABandProps) {
  return (
    <section className="bg-maroon-900 text-white py-9 text-center reveal" data-rp={dataRp}>
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <h2 className="text-white">{h2}</h2>
        <p className="text-white/85 max-w-[640px] mx-auto">{body}</p>
        <div className="flex flex-wrap gap-4 justify-center mt-6 max-[640px]:flex-col max-[640px]:items-stretch">
          {children}
        </div>
      </div>
    </section>
  )
}
