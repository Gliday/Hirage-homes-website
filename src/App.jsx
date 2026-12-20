import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from './router'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import WhySection from './components/WhySection'
import TestimonialsSection from './components/TestimonialsSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import ScrollProgress from './components/ScrollProgress'
import ListingsPage from './pages/ListingsPage'
import BrochuresPage from './pages/BrochuresPage'
import NeighbourhoodsPage from './pages/NeighbourhoodsPage'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.28, ease: [0.7, 0, 0.84, 0] } },
}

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

function PageContent({ path }) {
  switch (path) {
    case '/listings':        return <ListingsPage />
    case '/brochures':       return <BrochuresPage />
    case '/neighbourhoods':  return <NeighbourhoodsPage />
    default:                 return <HomePage />
  }
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <>
      <ScrollProgress />
      <BookingModal />
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          variants={pageVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <PageContent path={pathname} />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
