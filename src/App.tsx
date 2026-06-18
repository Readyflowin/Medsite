import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AuditPage } from './pages/AuditPage'
import { AppointmentFocusedClinicWebsitesPage } from './pages/AppointmentFocusedClinicWebsitesPage'
import { ClinicWebsiteDesignPage } from './pages/ClinicWebsiteDesignPage'
import { ClinicWebsiteCostIndiaPage } from './pages/ClinicWebsiteCostIndiaPage'
import { ClinicWebsiteRedesignPage } from './pages/ClinicWebsiteRedesignPage'
import { ClinicWebsiteSeoPage } from './pages/ClinicWebsiteSeoPage'
import { ClinicWebsiteVsPlatformsPage } from './pages/ClinicWebsiteVsPlatformsPage'
import { ContactPage } from './pages/ContactPage'
import { DoctorWebsiteDesignPage } from './pages/DoctorWebsiteDesignPage'
import { FounderPage } from './pages/FounderPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlanQuotePage } from './pages/PlanQuotePage'
import { PricingPage } from './pages/PricingPage'
import { TreatmentPagesForClinicSeoPage } from './pages/TreatmentPagesForClinicSeoPage'
import { WhatShouldClinicWebsiteIncludePage } from './pages/WhatShouldClinicWebsiteIncludePage'
import { WorkPage } from './pages/WorkPage'

function ScrollToRouteTarget() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    window.requestAnimationFrame(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: 'start', behavior: 'auto' })
    })
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToRouteTarget />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clinic-website-design" element={<ClinicWebsiteDesignPage />} />
          <Route path="/doctor-website-design" element={<DoctorWebsiteDesignPage />} />
          <Route path="/clinic-website-redesign" element={<ClinicWebsiteRedesignPage />} />
          <Route path="/clinic-website-cost-india" element={<ClinicWebsiteCostIndiaPage />} />
          <Route
            path="/appointment-focused-clinic-websites"
            element={<AppointmentFocusedClinicWebsitesPage />}
          />
          <Route path="/clinic-website-seo" element={<ClinicWebsiteSeoPage />} />
          <Route
            path="/treatment-pages-for-clinic-seo"
            element={<TreatmentPagesForClinicSeoPage />}
          />
          <Route
            path="/clinic-website-vs-platforms"
            element={<ClinicWebsiteVsPlatformsPage />}
          />
          <Route
            path="/what-should-a-clinic-website-include"
            element={<WhatShouldClinicWebsiteIncludePage />}
          />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/clinic-website-plan-and-quote" element={<PlanQuotePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/book-a-clinic-website-audit" element={<AuditPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
