import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import CaseStudyCDS from './pages/CaseStudyCDS'
import CaseStudyPanakeia from './pages/CaseStudyPanakeia'
import CaseStudyRajanna from './pages/CaseStudyRajanna'
import CaseStudyHomelyRent from './pages/CaseStudyHomelyRent'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/case-study/cds-digital" element={<CaseStudyCDS />} />
      <Route path="/case-study/panakeia" element={<CaseStudyPanakeia />} />
      <Route path="/case-study/rajanna-agri" element={<CaseStudyRajanna />} />
      <Route path="/case-study/homelyrent" element={<CaseStudyHomelyRent />} />
    </Routes>
  )
}
