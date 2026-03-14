import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MatchCard.css'
export default function MatchCard({ match }) {
  const navigate = useNavigate()
  const { fixture, home_team, away_team, goals, league_name, events } = match
  const { status } = fixture
  const isLive = ['1H','2H','ET','HT','P'].includes(status.short)
  const isFinished = ['FT','AET','PEN'].includes(status.short)
  const prevGoals = useRef({ home: goals.home, away: goals.away })
  const [flash, setFlash] = useState(null)
  useEffect(() => {
    if (goals.home !== prevGoals.current.home) setFlash('home')
    else if (goals.away !== prevGoals.current.away) setFlash('away')
    prevGoals.current = { home: goals.home, away: goals.away }
    if (flash) { const t = setTimeout(()=>setFlash(null),700); return ()=>clearTimeout(t) }
  }, [goals.home, goals.away])
  const lastEvent = events?.[events.length-1]
  return (
    <div onClick={()=>navigate('/match/'+fixture.id)} style={{cursor:'pointer'}} className={'match-card'+(isLive?' is-live':'')}>
      <div className='match-league'>{league_name}</div>
      <div className='match-body'>
        <div className='team'>
          {home_team.logo&&<img src={home_team.logo} alt={home_team.name} className='team-logo'/>}
          <span className='team-name'>{home_team.name}</span>
        </div>
        <div className='score-block'>
          <div className='score-line'>
            <span className={'score-num'+(flash==='home'?' score-flash':'')}>{goals.home??'-'}</span>
            <span className='score-sep'>:</span>
            <span className={'score-num'+(flash==='away'?' score-flash':'')}>{goals.away??'-'}</span>
          </div>
          <div className={'match-status'+(isLive?' status-live':'')+(isFinished?' status-ft':'')}>
            {isLive?<><span className='live-dot'/>{status.elapsed}'</>:isFinished?'FT':status.short}
          </div>
        </div>
        <div className='team team-away'>
          <span className='team-name'>{away_team.name}</span>
          {away_team.logo&&<img src={away_team.logo} alt={away_team.name} className='team-logo'/>}
        </div>
      </div>
      {lastEvent&&isLive&&(
        <div className='match-ticker'>
          <span className='ticker-time'>{lastEvent.time}'</span>
          <span className='ticker-icon'>{lastEvent.type==='Goal'?'⚽':lastEvent.type==='Card'?'🟨':'↔'}</span>
          <span className='ticker-text'>{lastEvent.player} — {lastEvent.team}</span>
        </div>
      )}
    </div>
  )
}



