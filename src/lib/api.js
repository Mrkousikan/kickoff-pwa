const BASE = '/api/v1'
async function get(path, params = {}) {
  const url = new URL(BASE + path, window.location.origin)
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
  const proto = window.location.protocol === 'https:' ? 'wss' : 'ws'
  const host = window.location.host
  return new WebSocket(proto+'://'+host+'/api/v1/scores/ws/'+room)
}
