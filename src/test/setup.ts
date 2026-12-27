import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { useExpandedBooksStore } from '../stores/expandedBooks'
import { useFavoritesStore } from '../stores/favorites'
import { useSearchHistoryStore } from '../stores/searchHistory'

beforeEach(() => {
  // jsdom에 없는 브라우저 기능
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  useFavoritesStore.setState({ books: [] })
  useSearchHistoryStore.setState({ keywords: [] })
  useExpandedBooksStore.setState({ ids: [] })
  localStorage.clear()
  sessionStorage.clear()
})
