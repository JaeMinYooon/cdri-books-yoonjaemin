import type { BookSearchCondition, BookSearchResponse } from '../types/book'

const BOOK_SEARCH_URL = 'https://dapi.kakao.com/v3/search/book'

/** 기획: 페이지당 10개 */
export const PAGE_SIZE = 10
/** 카카오 API가 허용하는 마지막 페이지 */
export const MAX_PAGE = 50

interface SearchBooksParams extends BookSearchCondition {
  page: number
  signal?: AbortSignal
}

export async function searchBooks({ query, target, page, signal }: SearchBooksParams) {
  const params = new URLSearchParams({ query, page: String(page), size: String(PAGE_SIZE) })
  if (target) params.set('target', target)

  const response = await fetch(`${BOOK_SEARCH_URL}?${params}`, {
    headers: { Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}` },
    signal,
  })

  if (!response.ok) {
    throw new Error(`책 검색에 실패했습니다. (${response.status})`)
  }

  return (await response.json()) as BookSearchResponse
}
