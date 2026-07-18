import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import FeaturedListings from '../components/FeaturedListings'
import Footer from '../components/Footer'

export default function ListingsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <FeaturedListings />
      </div>
      <Footer />
    </>
  )
}
