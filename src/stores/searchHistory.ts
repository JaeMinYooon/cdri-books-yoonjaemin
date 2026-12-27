import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** 기획: 검색 기록은 최대 8개, 넘으면 오래된 것부터 지운다 */
export const MAX_HISTORY = 8

interface SearchHistoryState {
  keywords: string[]
  add: (keyword: string) => void
  remove: (keyword: string) => void
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      keywords: [],
      add: (keyword) =>
        set(({ keywords }) => ({
          // 같은 검색어를 다시 찾으면 중복으로 쌓지 않고 맨 앞으로 옮긴다
          keywords: [keyword, ...keywords.filter((item) => item !== keyword)].slice(0, MAX_HISTORY),
        })),
      remove: (keyword) =>
        set(({ keywords }) => ({ keywords: keywords.filter((item) => item !== keyword) })),
    }),
    { name: 'search-history' },
  ),
)
