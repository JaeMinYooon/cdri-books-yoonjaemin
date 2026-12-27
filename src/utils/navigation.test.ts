import type { Location } from 'react-router'
import { describe, expect, it } from 'vitest'
import { getNavLinks, getScrollKey } from './navigation'

const createLocation = (override: Partial<Location>): Location => ({
  pathname: '/',
  search: '',
  hash: '',
  state: null,
  key: 'default',
  mask: undefined,
  ...override,
})

describe('메뉴 이동', () => {
  it('찜 목록에 다녀오면 이전 검색 조건과 스크롤 키로 돌아간다', () => {
    const searchPage = createLocation({ search: '?query=react', key: 'search-key' })
    const { favorites } = getNavLinks(searchPage)

    const favoritesPage = createLocation({ pathname: '/favorites', state: favorites.state, key: 'favorites-key' })
    const { search } = getNavLinks(favoritesPage)

    expect(search.to).toBe('/?query=react')
    expect(getScrollKey(createLocation({ state: search.state, key: 'new-key' }))).toBe('search-key')
  })

  it('검색 화면에서 도서 검색을 누르면 초기 화면으로 간다', () => {
    const { search } = getNavLinks(createLocation({ search: '?query=react' }))
    expect(search).toEqual({ to: '/' })
  })

  it('찜 목록에 바로 들어왔으면 초기 검색 화면으로 간다', () => {
    const { search } = getNavLinks(createLocation({ pathname: '/favorites' }))
    expect(search.to).toBe('/')
  })
})
