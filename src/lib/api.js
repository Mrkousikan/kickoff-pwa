const BASE_URL = import.meta.env.VITE_API_URL || ''
const BASE = BASE_URL + '/api/v1'
async function get(path, params = {}) {
  const url = new URL(BASE + path, BASE_URL || window.location.origin)
  Object.entries(params).forEach(([k,v]) => v != null && url.searchParams.set(k,v))
  const res = await fetch(url)
  if (!res.ok) throw new Error('API error ' + res.status)
  return res.json()
}
export const api = {
  liveScores: (league) => get('/scores/live', { league }),
  today:      (league) => get('/scores/today', { league }),
  standings:  (id, season) => get('/scores/standings/'+id, { season }),
  topScorers: (id, season) => get('/scores/top-scorers/'+id, { season }),
  prediction: (id) => get('/scores/prediction/'+id),
  news:       (q) => get('/news/', { q }),
}
export function createWebSocket(room = 'all') {
  const backendUrl = import.meta.env.VITE_API_URL || ''
  if (backendUrl) {
    const wsUrl = backendUrl.replace('https://', 'wss://').replace('http://', 'ws://')
    return new WebSocket(wsUrl + '/api/v1/scores/ws/' + room)
  }
  const proto = window.location.protocol === 'https:' ? 'wss' : 'ws'
  return new WebSocket(proto + '://' + window.location.host + '/api/v1/scores/ws/' + room)
}
