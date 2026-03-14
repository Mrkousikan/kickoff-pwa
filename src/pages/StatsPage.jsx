import { useState, useEffect } from 'react'
import { api } from '../lib/api'
import './StatsPage.css'
const LEAGUES = [{id:39,name:'Premier League',flag:'🏴'},{id:140,name:'La Liga',flag:'🇪🇸'},{id:135,name:'Serie A',flag:'🇮🇹'},{id:78,name:'Bundesliga',flag:'🇩🇪'},{id:2,name:'UCL',flag:'⭐'}]
export default function StatsPage() {
  const [league, setLeague] = useState(39)
  const [tab, setTab] = useState('standings')
  const [standings, setStandings] = useState([])
  const [scorers, setScorers] = useState([])
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    setLoading(true)
    const p = tab==='standings' ? api.standings(league).then(r=>setStandings(r.standings||[])) : api.topScorers(league).then(r=>setScorers(r.players||[]))
    p.catch(()=>{}).finally(()=>setLoading(false))
  }, [league, tab])
  return (
    <div className='stats-page'>
      <header className='page-header'>
        <div className='header-top'><h1 className='page-title'>Stats</h1></div>
        <div className='league-chips' style={{paddingBottom:12}}>
          {LEAGUES.map(l=>(<button key={l.id} className={'league-chip '+(league===l.id?'active':'')} onClick={()=>setLeague(l.id)}>{l.flag} {l.name}</button>))}
        </div>
        <div className='stats-tabs'>
          {['standings','scorers'].map(t=>(<button key={t} className={'stats-tab '+(tab===t?'active':'')} onClick={()=>setTab(t)}>{t==='standings'?'Table':'Top Scorers'}</button>))}
        </div>
      </header>
      <div className='stats-content'>
        {loading ? Array.from({length:6}).map((_,i)=>(<div key={i} className='skeleton' style={{height:44,borderRadius:8,marginBottom:4}}/>))
        : tab==='standings' ? <StandingsTable rows={standings}/> : <ScorersList players={scorers}/>}
      </div>
    </div>
  )
}
function StandingsTable({rows}) {
  if (!rows.length) return <div className='empty-state'><div className='empty-icon'>📊</div><p>No data — add API key for real stats</p></div>
  return (
    <div className='standings-wrap'>
      <div className='standings-header'><span className='col-rank'>#</span><span className='col-team'>Team</span><span className='col-num'>P</span><span className='col-num'>W</span><span className='col-num'>D</span><span className='col-num'>L</span><span className='col-num'>GD</span><span className='col-pts'>Pts</span></div>
      {rows.map((row,i)=>(
        <div key={row.team.id} className='standings-row slide-up' style={{animationDelay:i*20+'ms'}}>
          <span className='col-rank' style={{color:i<4?'var(--blue)':i<6?'var(--amber)':'var(--text3)'}}>{row.rank}</span>
          <div className='col-team'>{row.team.logo&&<img src={row.team.logo} alt='' className='s-logo'/>}<span>{row.team.name}</span></div>
          <span className='col-num'>{row.played}</span><span className='col-num'>{row.won}</span><span className='col-num'>{row.drawn}</span><span className='col-num'>{row.lost}</span>
          <span className='col-num' style={{color:row.goal_diff>0?'var(--green)':row.goal_diff<0?'var(--red)':'inherit'}}>{row.goal_diff>0?'+':''}{row.goal_diff}</span>
          <span className='col-pts'>{row.points}</span>
        </div>
      ))}
    </div>
  )
}
function ScorersList({players}) {
  if (!players.length) return <div className='empty-state'><div className='empty-icon'>⚽</div><p>No data — add API key for real stats</p></div>
  return (
    <div className='scorers-list'>
      {players.map((p,i)=>(
        <div key={p.id} className='scorer-row slide-up' style={{animationDelay:i*20+'ms'}}>
          <span className='scorer-rank'>{i+1}</span>
          {p.photo&&<img src={p.photo} alt={p.name} className='scorer-photo'/>}
          <div className='scorer-info'><span className='scorer-name'>{p.name}</span><span className='scorer-team'>{p.team}</span></div>
          <div className='scorer-stats'>
            <div className='scorer-stat'><span className='s-val'>{p.goals}</span><span className='s-lbl'>Goals</span></div>
            <div className='scorer-stat'><span className='s-val'>{p.assists}</span><span className='s-lbl'>Ast</span></div>
          </div>
        </div>
      ))}
    </div>
  )
}
