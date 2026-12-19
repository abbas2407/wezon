import { StrictMode, useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/outfit/500.css'
import '@fontsource/outfit/600.css'
import '@fontsource/outfit/700.css'
import '@fontsource/outfit/800.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles/base.css'
import './styles/sections.css'
import './styles/mockups.css'
import './styles/responsive.css'
import './styles/buttons.css'
import './styles/effects.css'
import { useSmoothScroll } from './lib/ui'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import WhoWeServe from './components/WhoWeServe'
import ServicesSection from './components/ServicesSection'
import ProjectsSection from './components/ProjectsSection'
import PortfolioGallery from './components/PortfolioGallery'
import ProcessSection from './components/ProcessSection'
import IndustriesSection from './components/IndustriesSection'
import BrandStatement from './components/BrandStatement'
import CustomSolutions from './components/CustomSolutions'
import LocationSection from './components/LocationSection'
import FAQSection from './components/FAQSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import Modals from './components/Modals'
import { Cursor, Preloader, ScrollExtras } from './components/Chrome'
import NeuralBackground from './components/NeuralBackground'
import StarCursor from './components/StarCursor'

// iOS only applies :active styles once a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true })

function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useSmoothScroll()
  return (
    <>
      <Preloader onDone={done} />
      <Navigation />
      <main>
        <HeroSection ready={ready} />
        <AboutSection />
        <WhoWeServe />
        <ServicesSection />
        <ProjectsSection />
        <PortfolioGallery />
        <ProcessSection />
        <IndustriesSection />
        <BrandStatement />
        <CustomSolutions />
        <LocationSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollExtras />
      <Modals />
      <Cursor />
      <NeuralBackground />
      <StarCursor />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
