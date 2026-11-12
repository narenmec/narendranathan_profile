import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { ProfessionalSummary } from './components/sections/ProfessionalSummary'
import { CareerSection } from './components/sections/CareerSection'
import { AchievementGrid } from './components/sections/AchievementGrid'
import { ResearchSection } from './components/sections/ResearchSection'
import { LeadershipSection } from './components/sections/LeadershipSection'
import { DigitalTransformation } from './components/sections/DigitalTransformation'
import { ProjectPortfolio } from './components/sections/ProjectPortfolio'
import { ControllerPositioning } from './components/sections/ControllerPositioning'
import { ContactSection } from './components/sections/ContactSection'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-crimson focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <HeroSection />
        <ProfessionalSummary />
        <CareerSection />
        <AchievementGrid />
        <ResearchSection />
        <LeadershipSection />
        <DigitalTransformation />
        <ProjectPortfolio />
        <ControllerPositioning />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
