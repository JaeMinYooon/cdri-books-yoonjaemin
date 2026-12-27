import type { Location } from 'react-router'

interface SearchLinkState {
  /** 이 키로 저장해 둔 스크롤 위치를 복원한다 */
  scrollKey?: string
}

interface FavoritesLinkState {
  /** 찜 목록으로 오기 직전의 검색 조건 (URL 쿼리스트링) */
  lastSearch?: string
  /** 찜 목록으로 오기 직전 검색 화면의 스크롤 키 */
  lastScrollKey?: string
}

/** 스크롤 위치를 저장하고 찾을 때 쓰는 키. 기본값은 이동할 때마다 새로 생기는 location.key다 */
export function getScrollKey(location: Location) {
  return (location.state as SearchLinkState | null)?.scrollKey ?? location.key
}

/**
 * 메뉴가 이동할 주소와 함께 넘길 상태를 만든다.
 * 검색 화면을 떠날 때 검색 조건과 스크롤 키를 넘겨 두었다가, 돌아올 때 그대로 되돌려준다
 */
export function getNavLinks(location: Location) {
  if (location.pathname === '/') {
    return {
      // 검색 화면에서 다시 누르면 초기 화면으로 돌아간다
      search: { to: '/' },
      favorites: {
        to: '/favorites',
        state: {
          lastSearch: location.search,
          lastScrollKey: getScrollKey(location),
        } satisfies FavoritesLinkState,
      },
    }
  }

  const { lastSearch = '', lastScrollKey } = (location.state ?? {}) as FavoritesLinkState
  return {
    search: {
      to: `/${lastSearch}`,
      state: { scrollKey: lastScrollKey } satisfies SearchLinkState,
    },
    favorites: { to: '/favorites', state: location.state },
  }
}
