import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Doctor } from './pages/Doctor'
import { Approach } from './pages/Approach'
import { AreasOfCare } from './pages/AreasOfCare'
import { AreaDetail } from './pages/AreaDetail'
import { HowWeConsult } from './pages/HowWeConsult'
import { OnlineConsultation } from './pages/OnlineConsultation'
import { WhyChoose } from './pages/WhyChoose'
import { HealthLibrary } from './pages/HealthLibrary'
import { FAQ } from './pages/FAQ'
import { Contact } from './pages/Contact'
import { BookAppointment } from './pages/BookAppointment'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="doctor" element={<Doctor />} />
          <Route path="our-approach" element={<Approach />} />
          <Route path="areas-of-care" element={<AreasOfCare />} />
          <Route path="areas-of-care/:areaId" element={<AreaDetail />} />
          <Route path="how-we-consult" element={<HowWeConsult />} />
          <Route path="online-consultation" element={<OnlineConsultation />} />
          <Route path="why-choose-us" element={<WhyChoose />} />
          <Route path="health-library" element={<HealthLibrary />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book-appointment" element={<BookAppointment />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
