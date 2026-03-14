import './NewsCard.css'
export default function NewsCard({ item }) {
  const { title, summary, url, source, published, image } = item
  const timeAgo = (() => { try { const d = new Date(published); const mins = Math.floor((Date.now()-d)/60000); return mins < 60 ? mins+'m ago' : Math.floor(mins/60)+'h ago' } catch { return '' } })()
  return (
    <a className='news-card' href={url} target='_blank' rel='noopener noreferrer'>
      {image && <div className='news-img-wrap'><img src={image} alt={title} className='news-img' loading='lazy' onError={e=>e.target.parentElement.style.display='none'} /></div>}
      <div className='news-body'>
        <div className='news-meta'>
          <span className='news-source'>{source}</span>
          <span className='news-time'>{timeAgo}</span>
        </div>
        <h3 className='news-title'>{title}</h3>
        {summary && <p className='news-summary'>{summary}</p>}
      </div>
    </a>
  )
}
