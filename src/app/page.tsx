'use client'

import TopBar from './components/TopBar'
import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import DoctorSection from './components/DoctorSection'
import DepartmentSection from './components/DepartmentSection'
import TreatmentSection from './components/TreatmentSection'
import WhyUsSection from './components/WhyUsSection'
import FacilityGallery from './components/FacilityGallery'
import CaseSection from './components/CaseSection'
import MapSection from './components/MapSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import PortfolioNotice from './components/PortfolioNotice'

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main className="main-content">
        <HeroSlider />
        <DoctorSection />
        <DepartmentSection />
        <TreatmentSection />
        <WhyUsSection />
        <FacilityGallery />
        <CaseSection />
        <MapSection />
        <ContactSection />
      </main>
      <Footer />
      <BottomNav />
      <PortfolioNotice />
    </>
  )
}
