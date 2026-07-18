import { Routes, Route } from './router'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import WhySection from './components/WhySection'
import TestimonialsSection from './components/TestimonialsSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import ListingsPage from './pages/ListingsPage'
import BrochuresPage from './pages/BrochuresPage'
import NeighbourhoodsPage from './pages/NeighbourhoodsPage'

function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <BookingModal />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<ListingsPage />} />
        <Route path="/brochures" element={<BrochuresPage />} />
        <Route path="/neighbourhoods" element={<NeighbourhoodsPage />} />
      </Routes>
    </>
  )
}
