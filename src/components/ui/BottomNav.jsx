import { NavLink } from 'react-router-dom'
import { useStore } from '../../lib/store'
import './BottomNav.css'
const tabs = [
  { to:'/', label:'Scores' },
  { to:'/news', label:'News' },
  { to:'/stats', label:'Stats' },
  { to:'/wallpaper', label:'Wallpaper' },
]
export default function BottomNav() {
  const liveCount = useStore(s => s.liveCount)
  return (
    <nav className='bottom-nav'>
      {tabs.map(({ to, label }) => (
        <NavLink key={to} to={to} end={to==='/'} className={({ isActive }) => 'nav-tab ' + (isActive ? 'active' : '')}>
          <div className='nav-icon-wrap'>
            <span className='nav-emoji'>{to==='/'?'⚽':to==='/news'?'📰':to==='/stats'?'📊':'🎨'}</span>
            {to === '/' && liveCount > 0 && <span className='nav-badge'>{liveCount}</span>}
          </div>
          <span className='nav-label'>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
