import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import BrochuresSection from '../components/BrochuresSection'
import Footer from '../components/Footer'

export default function BrochuresPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <BrochuresSection />
      </div>
      <Footer />
    </>
  )
}
