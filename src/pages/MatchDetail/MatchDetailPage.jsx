import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'
import './MatchDetailPage.css'
export default function MatchDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [match, setMatch] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('timeline')
  useEffect(() => {
    fetch('/api/v1/matches/' + id).then(r=>r.json()).then(d=>{ if(d.match) setMatch(d.match) }).finally(()=>setLoading(false))
  }, [id])
  if (loading) return <div className='detail-loading'><div className='skeleton' style={{height:200,margin:16}}/><div className='skeleton' style={{height:400,margin:16}}/></div>
  if (!match) return <div className='detail-error'><p>Match not found</p><button onClick={()=>navigate('/')}>Go back</button></div>
  const { fixture, home_team, away_team, goals, half_time, league_name, events, home_lineup, away_lineup, referee } = match
  const isLive = ['1H','2H','HT'].includes(fixture.status.short)
  const isFinished = fixture.status.short === 'FT'
  return (
    <div className='detail-page'>
      <div className='detail-header'>
        <button className='back-btn' onClick={()=>navigate('/')}>← Back</button>
        <span className='detail-league'>{league_name}</span>
      </div>
      <div className='detail-score-card'>
        <div className='detail-team'>
          {home_team.logo && <img src={home_team.logo} alt={home_team.name} className='detail-logo'/>}
          <span className='detail-team-name'>{home_team.name}</span>
        </div>
        <div className='detail-score-center'>
          <div className='detail-score'>
            <span className='detail-num'>{goals.home ?? '-'}</span>
            <span className='detail-sep'>:</span>
            <span className='detail-num'>{goals.away ?? '-'}</span>
          </div>
          <div className={'detail-status '+(isLive?'live':isFinished?'ft':'')}>
            {isLive ? <><span className='live-dot'/> Live</> : isFinished ? 'Full Time' : fixture.status.short}
          </div>
          {half_time?.home != null && <div className='detail-ht'>HT {half_time.home} - {half_time.away}</div>}
        </div>
        <div className='detail-team detail-team-right'>
          {away_team.logo && <img src={away_team.logo} alt={away_team.name} className='detail-logo'/>}
          <span className='detail-team-name'>{away_team.name}</span>
        </div>
      </div>
      <div className='detail-tabs'>
        {['timeline','lineups'].map(t=>(
          <button key={t} className={'detail-tab '+(tab===t?'active':'')} onClick={()=>setTab(t)}>
            {t==='timeline'?'Timeline':'Lineups'}
          </button>
        ))}
      </div>
      {tab==='timeline' && (
        <div className='timeline'>
          {events.length===0 ? (
            <div className='empty-state'><div className='empty-icon'>⏱</div><p>No events yet</p></div>
          ) : events.map((ev,i)=>(
            <div key={i} className={'timeline-event '+(ev.team===home_team.name?'home':'away')}>
              <div className='ev-minute'>{ev.minute}'</div>
              <div className='ev-icon'>{ev.type==='Goal'?'⚽':ev.type==='Card'?'🟨':'↔'}</div>
              <div className='ev-info'>
                <span className='ev-player'>{ev.player}</span>
                {ev.type==='Sub' && <span className='ev-detail'>↑ {ev.detail}</span>}
                <span className='ev-team'>{ev.team}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab==='lineups' && (
        <div className='lineups'>
          <div className='lineup-col'>
            <div className='lineup-header'>{home_team.name}</div>
            {home_lineup.length===0 ? <p className='no-lineup'>Lineup not available</p> : home_lineup.map((p,i)=>(
              <div key={i} className='lineup-player'><span className='lineup-num'>{i+1}</span>{p}</div>
            ))}
          </div>
          <div className='lineup-col'>
            <div className='lineup-header'>{away_team.name}</div>
            {away_lineup.length===0 ? <p className='no-lineup'>Lineup not available</p> : away_lineup.map((p,i)=>(
              <div key={i} className='lineup-player'><span className='lineup-num'>{i+1}</span>{p}</div>
            ))}
          </div>
        </div>
      )}
      {referee && <div className='detail-referee'>Referee: {referee}</div>}
    </div>
  )
}
