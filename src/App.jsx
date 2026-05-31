import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturedListings from './components/FeaturedListings'
import BrochuresSection from './components/BrochuresSection'
import StatsSection from './components/StatsSection'
import WhySection from './components/WhySection'
import NeighborhoodSection from './components/NeighborhoodSection'
import TestimonialsSection from './components/TestimonialsSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturedListings />
      <BrochuresSection />
      <StatsSection />
      <WhySection />
      <NeighborhoodSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </>
  )
}
