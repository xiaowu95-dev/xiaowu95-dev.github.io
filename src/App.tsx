import { Navigate, Route, Routes } from 'react-router-dom'
import AppDetail from '@/pages/AppDetail'
import Home from '@/pages/Home'
import ScrewWorkshopDetail from '@/pages/ScrewWorkshopDetail'
import TimeAgeDetail from '@/pages/TimeAgeDetail'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app/kogo" element={<AppDetail variant="japanese" />} />
      <Route path="/app/kogo-topik" element={<AppDetail variant="topik" />} />
      <Route path="/app/kogo-hsk" element={<AppDetail variant="hsk" />} />
      <Route path="/app/time-age" element={<TimeAgeDetail />} />
      <Route path="/app/screw-workshop" element={<ScrewWorkshopDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
