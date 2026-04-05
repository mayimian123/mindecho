import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FilmGrain from './components/FilmGrain'
import Nav from './components/Nav'
import LandingPage from './pages/LandingPage'
import InputPage from './pages/InputPage'
import ReportPage from './pages/ReportPage'
import ArchivePage from './pages/ArchivePage'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <FilmGrain />
      <Nav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dream" element={<InputPage />} />
        <Route path="/report/:id" element={<ReportPage />} />
        <Route path="/archive" element={<ArchivePage />} />
      </Routes>
    </BrowserRouter>
  )
}
