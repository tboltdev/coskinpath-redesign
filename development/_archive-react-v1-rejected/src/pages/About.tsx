import { Hero } from '../components/about/Hero'
import { Approach } from '../components/about/Approach'
import { Laboratory } from '../components/about/Laboratory'
import { Leadership } from '../components/about/Leadership'
import { Why } from '../components/about/Why'
import { CTABand } from '../components/shared/CTABand'
import { LinkButton } from '../components/shared/Button'
import { ABOUT } from '../data/content'

export function About() {
  const { finalCta } = ABOUT
  return (
    <>
      <Hero />
      <Approach />
      <Laboratory />
      <Leadership />
      <Why />
      <CTABand h2={finalCta.h2} body={finalCta.body} dataRp="about-cta">
        <LinkButton variant="on-dark" href="#">
          {finalCta.button}
        </LinkButton>
      </CTABand>
    </>
  )
}
