import { useEffect, useState } from 'react'
import { useStore } from '../lib/store'
import { useLiveScores } from '../hooks/useLiveScores'
import { api } from '../lib/api'
import MatchCard from '../components/scores/MatchCard'
import './ScoresPage.css'
const LEAGUES = [
  {id:null,name:'All'},{id:39,name:'EPL'},{id:140,name:'La Liga'},
  {id:135,name:'Serie A'},{id:78,name:'Bundesliga'},{id:2,name:'UCL'},{id:323,name:'ISL'}
]
export default function ScoresPage() {
  const liveMatches = useStore(s => s.liveMatches)
  const wsStatus = useStore(s => s.wsStatus)
  const lastUpdated = useStore(s => s.lastUpdated)
  const [filter, setFilter] = useState(null)
  const [todayMatches, setToday] = useState([])
  const [tab, setTab] = useState('live')
  const [loading, setLoading] = useState(false)
  const { refresh } = useLiveScores('all')
  useEffect(() => {
    if (tab === 'today') {
      setLoading(true)
      api.today(filter).then(r => setToday(r.fixtures || [])).finally(() => setLoading(false))
    }
  }, [tab, filter])
  const matches = tab === 'live' ? liveMatches : todayMatches
  return (
    <div className='scores-page'>
      <header className='page-header'>
        <div className='header-top'>
          <h1 className='app-title'>KickOff</h1>
          <div className='ws-status'>
            <span className={'ws-dot ' + wsStatus} />
            <span className='ws-label'>{wsStatus==='connected'?'Live':wsStatus==='connecting'?'Connecting':'Offline'}</span>
          </div>
        </div>
        <div className='score-tabs'>
          {['live','today'].map(t => (
            <button key={t} className={'score-tab '+(tab===t?'active':'')} onClick={()=>setTab(t)}>
              {t==='live'?<><span className='live-dot' style={{width:6,height:6}}/> Live</>:'Today'}
            </button>
          ))}
        </div>
        <div className='league-chips'>
          {LEAGUES.map(l => (
            <button key={l.id??'all'} className={'league-chip '+(filter===l.id?'active':'')} onClick={()=>setFilter(l.id)}>{l.name}</button>
          ))}
        </div>
      </header>
      {lastUpdated && (
        <div className='last-updated'>
          Updated {lastUpdated.toLocaleTimeString()}
          <button className='refresh-btn' onClick={refresh}>↻</button>
        </div>
      )}
      <div className='matches-list'>
        {loading ? Array.from({length:3}).map((_,i)=>(<div key={i} className='skeleton' style={{height:96,marginBottom:10}}/>))
        : matches.length===0 ? (
          <div className='empty-state'><div className='empty-icon'>⚽</div><p>{tab==='live'?'No live matches right now':'No fixtures today'}</p><span>Check back soon</span></div>
        ) : matches.map((m,i) => (
          <div key={m.fixture.id} className='slide-up' style={{animationDelay:i*40+'ms'}}>
            <MatchCard match={m} />
          </div>
        ))}
      </div>
    </div>
  )
}
