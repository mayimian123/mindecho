import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FilmGrain from './components/FilmGrain'
import InputPage from './pages/InputPage'
import ReportPage from './pages/ReportPage'
import ArchivePage from './pages/ArchivePage'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <FilmGrain />
      <Routes>
        <Route path="/" element={<InputPage />} />
        <Route path="/report/:id" element={<ReportPage />} />
        <Route path="/archive" element={<ArchivePage />} />
      </Routes>
    </BrowserRouter>
  )
}
