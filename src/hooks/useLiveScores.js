import { useEffect, useRef, useCallback } from 'react'
import { createWebSocket } from '../lib/api'
import { useStore } from '../lib/store'
export function useLiveScores(room = 'all') {
  const ws = useRef(null)
  const reconnectTimer = useRef(null)
  const setLiveMatches = useStore(s => s.setLiveMatches)
  const setWsStatus = useStore(s => s.setWsStatus)
  const connect = useCallback(() => {
    if (ws.current?.readyState === WebSocket.OPEN) return
    setWsStatus('connecting')
    const socket = createWebSocket(room)
    ws.current = socket
    socket.onopen = () => { setWsStatus('connected'); clearTimeout(reconnectTimer.current) }
    socket.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data)
        if (msg.type === 'live_scores') setLiveMatches(msg.data.matches || [])
        if (msg.type === 'ping') socket.send(JSON.stringify({ type: 'pong' }))
      } catch {}
    }
    socket.onclose = () => { setWsStatus('disconnected'); reconnectTimer.current = setTimeout(connect, 5000) }
    socket.onerror = () => socket.close()
  }, [room])
  const refresh = useCallback(() => {
    ws.current?.readyState === WebSocket.OPEN && ws.current.send(JSON.stringify({ type: 'refresh' }))
  }, [])
  useEffect(() => {
    connect()
    const heartbeat = setInterval(() => {
      ws.current?.readyState === WebSocket.OPEN && ws.current.send(JSON.stringify({ type: 'ping' }))
    }, 45000)
    return () => { clearInterval(heartbeat); clearTimeout(reconnectTimer.current); ws.current?.close() }
  }, [connect])
  return { refresh }
}
