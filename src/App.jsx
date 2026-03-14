import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import BottomNav from './components/ui/BottomNav'
import ScoresPage from './pages/ScoresPage'
import NewsPage from './pages/NewsPage'
import StatsPage from './pages/StatsPage'
import WallpaperPage from './pages/WallpaperPage'
import MatchDetailPage from './pages/MatchDetail/MatchDetailPage'
import './App.css'
export default function App() {
  return (
    <BrowserRouter>
      <div className='app-shell'>
        <main className='app-main'>
          <Routes>
            <Route path='/' element={<ScoresPage />} />
            <Route path='/news' element={<NewsPage />} />
            <Route path='/stats' element={<StatsPage />} />
            <Route path='/wallpaper' element={<WallpaperPage />} />
            <Route path='/match/:id' element={<MatchDetailPage />} />
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
