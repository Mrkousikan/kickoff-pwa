import { useState } from 'react'
import './WallpaperPage.css'
const PLAYERS = ['Kylian Mbappe','Erling Haaland','Vinicius Jr.','Mohamed Salah','Jude Bellingham','Pedri','Rodri','Lamine Yamal','Phil Foden','Harry Kane','Bukayo Saka']
const STYLES = [{id:'cinematic',label:'Cinematic'},{id:'comic',label:'Comic Art'},{id:'neon',label:'Neon Glow'},{id:'retro',label:'Retro 90s'},{id:'minimal',label:'Minimal'},{id:'watercolour',label:'Watercolour'}]
const CELEBRATIONS = ['Arms wide','Backflip','Knee slide','Fist pump','Dance','Shhh finger']
export default function WallpaperPage() {
  const [player, setPlayer] = useState('')
  const [custom, setCustom] = useState('')
  const [style, setStyle] = useState('cinematic')
  const [celebration, setCelebration] = useState('Arms wide')
  const [status, setStatus] = useState('idle')
  const [prompt, setPrompt] = useState('')
  const selected = custom || player
  function buildPrompt() {
    return 'Portrait of '+selected+' football player, '+celebration+' celebration, '+style+' style, phone wallpaper portrait 9:16, high quality'
  }
  async function generate() {
    if (!selected) return
    const p = buildPrompt()
    setPrompt(p)
    setStatus('loading')
    try {
      const res = await fetch('/api/v1/wallpaper/generate', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({player:selected,style,celebration,prompt:p}) })
      const data = await res.json()
      setStatus(data.image_url ? 'done' : 'demo')
    } catch { setStatus('demo') }
  }
  return (
    <div className='wp-page'>
      <header className='page-header'>
        <div className='header-top'><h1 className='page-title'>Wallpaper</h1><span className='ai-badge'>AI</span></div>
        <p className='page-sub'>Generate celebration posters for your favourite players</p>
      </header>
      <div className='wp-content'>
        <div className='wp-section'>
          <div className='wp-label'><span className='step-num'>1</span> Choose player</div>
          <div className='player-grid'>
            {PLAYERS.map(p=>(<button key={p} className={'player-chip '+(player===p&&!custom?'active':'')} onClick={()=>{setPlayer(p);setCustom('')}}>{p}</button>))}
          </div>
          <input className='custom-input' placeholder='Or type any player name...' value={custom} onChange={e=>{setCustom(e.target.value);setPlayer('')}}/>
        </div>
        <div className='wp-section'>
          <div className='wp-label'><span className='step-num'>2</span> Pick a style</div>
          <div className='style-grid'>
            {STYLES.map(s=>(<button key={s.id} className={'style-card '+(style===s.id?'active':'')} onClick={()=>setStyle(s.id)}>{s.label}</button>))}
          </div>
        </div>
        <div className='wp-section'>
          <div className='wp-label'><span className='step-num'>3</span> Celebration pose</div>
          <div className='player-grid'>
            {CELEBRATIONS.map(c=>(<button key={c} className={'player-chip '+(celebration===c?'active':'')} onClick={()=>setCelebration(c)}>{c}</button>))}
          </div>
        </div>
        <button className={'generate-btn'+((!selected||status==='loading')?' disabled':'')} onClick={generate} disabled={!selected||status==='loading'}>
          {status==='loading' ? 'Generating...' : 'Generate Wallpaper'}
        </button>
        {status==='demo' && (
          <div className='wp-demo fade-in'>
            <div className='demo-placeholder'>
              <div className='demo-inner'>
                <div style={{fontSize:40}}>🎨</div>
                <p className='demo-title'>{selected}</p>
                <p className='demo-style'>{STYLES.find(s=>s.id===style)?.label} · {celebration}</p>
                <p className='demo-note'>Add OPENAI_API_KEY to backend .env to generate real wallpapers</p>
              </div>
            </div>
            <div className='prompt-box'><div className='prompt-label'>Generated prompt</div><p className='prompt-text'>{prompt}</p></div>
          </div>
        )}
      </div>
    </div>
  )
}
