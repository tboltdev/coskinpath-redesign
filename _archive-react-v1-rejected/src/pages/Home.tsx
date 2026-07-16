import { Hero } from '../components/home/Hero'
import { FirstSection } from '../components/home/FirstSection'
import { Services } from '../components/home/Services'
import { Features } from '../components/home/Features'
import { Providers } from '../components/home/Providers'
import { TrustBar } from '../components/shared/TrustBar'
import { CTABand } from '../components/shared/CTABand'
import { LinkButton } from '../components/shared/Button'
import { HOME } from '../data/content'
import { PHYSICIAN_PORTAL_URL } from '../config'

export function Home() {
  const { finalCta } = HOME
  return (
    <>
      <Hero />
      <TrustBar />
      <FirstSection />
      <Services />
      <Features />
      <Providers />
      <CTABand h2={finalCta.h2} body={finalCta.body} dataRp="home-cta">
        <LinkButton variant="on-dark" href={PHYSICIAN_PORTAL_URL} target="_blank" rel="noopener">
          {finalCta.primaryCta}
        </LinkButton>
        <LinkButton variant="outline-on-dark" href="#">
          {finalCta.secondaryCta}
        </LinkButton>
      </CTABand>
    </>
  )
}
