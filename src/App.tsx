import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ResearchDetail from './pages/ResearchDetail'
import WritingDetail from './pages/WritingDetail'
//import CV from '../draft/CV'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/research/:id" element={<ResearchDetail />} />
      <Route path="/writing/:id" element={<WritingDetail />} />
      {/*<Route path="/cv" element={<CV />} /> */}
    </Routes>
  )
}
