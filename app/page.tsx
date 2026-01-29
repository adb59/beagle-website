import { Hero } from "@/components/sections/Hero"
import { Overview } from "@/components/sections/Overview"
import { PainSolutions } from "@/components/sections/PainSolutions"
import { ServiceAsSoftware } from "@/components/sections/ServiceAsSoftware"
import { Services } from "@/components/sections/Services"
import { EvolvableProducts } from "@/components/sections/EvolvableProducts"
import { Differentiators } from "@/components/sections/Differentiators"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Results } from "@/components/sections/Results"
import { FAQ } from "@/components/sections/FAQ"
import { FinalCTA } from "@/components/sections/FinalCTA"
import { Footer } from "@/components/sections/Footer"
import { Assessment } from "@/components/sections/Assessment"

export default function Home() {
  return (
    <>
      <Hero />
      <Overview />
      <PainSolutions />
      <ServiceAsSoftware />
      <Services />
      <EvolvableProducts />
      <Differentiators />
      <Assessment />
      <HowItWorks />
      <Results />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}
