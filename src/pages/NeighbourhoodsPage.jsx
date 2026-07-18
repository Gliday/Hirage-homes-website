import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import NeighborhoodSection from '../components/NeighborhoodSection'
import Footer from '../components/Footer'

export default function NeighbourhoodsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <NeighborhoodSection />
      </div>
      <Footer />
    </>
  )
}
