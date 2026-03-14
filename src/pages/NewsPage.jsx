import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import NewsCard from '../components/news/NewsCard'
import './NewsPage.css'
export default function NewsPage() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [debouncedQ, setDQ] = useState('')
  useEffect(() => { const t = setTimeout(()=>setDQ(query),400); return ()=>clearTimeout(t) }, [query])
  useEffect(() => {
    setLoading(true)
    api.news(debouncedQ||undefined).then(r=>setNews(r.news||[])).catch(()=>setNews([])).finally(()=>setLoading(false))
  }, [debouncedQ])
  return (
    <div className='news-page'>
      <header className='page-header'>
        <div className='header-top'><h1 className='page-title'>News</h1></div>
        <div className='search-wrap'>
          <span style={{color:'var(--text3)'}}>🔍</span>
          <input className='search-input' placeholder='Search teams, players...' value={query} onChange={e=>setQuery(e.target.value)} />
          {query && <button className='clear-btn' onClick={()=>setQuery('')}>×</button>}
        </div>
      </header>
      <div className='news-list'>
        {loading ? Array.from({length:5}).map((_,i)=>(<div key={i} className='skeleton' style={{height:100,borderRadius:12}}/>))
        : news.length===0 ? <div className='empty-state'><div className='empty-icon'>📰</div><p>No news found</p></div>
        : news.map((item,i)=>(
          <div key={item.url+i} className='slide-up' style={{animationDelay:i*30+'ms'}}>
            <NewsCard item={item}/>
          </div>
        ))}
      </div>
    </div>
  )
}
