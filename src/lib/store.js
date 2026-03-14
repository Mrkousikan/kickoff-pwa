import { create } from 'zustand'
export const useStore = create((set, get) => ({
  liveMatches: [], liveCount: 0, lastUpdated: null, wsStatus: 'disconnected',
  setLiveMatches: (matches) => set({ liveMatches: matches, liveCount: matches.length, lastUpdated: new Date() }),
  setWsStatus: (status) => set({ wsStatus: status }),
  favourites: JSON.parse(localStorage.getItem('ko_favourites') || '[]'),
  toggleFavourite: (teamId) => {
    const next = get().favourites.includes(teamId) ? get().favourites.filter(id=>id!==teamId) : [...get().favourites, teamId]
    localStorage.setItem('ko_favourites', JSON.stringify(next))
    set({ favourites: next })
  },
  isFavourite: (teamId) => get().favourites.includes(teamId),
  activeLeague: null,
  setActiveLeague: (id) => set({ activeLeague: id }),
  news: [], newsLoading: false,
  setNews: (news) => set({ news }),
  setNewsLoading: (v) => set({ newsLoading: v }),
}))
