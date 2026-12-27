import type { BookSearchCondition, BookSearchResponse } from '../types/book'

const BOOK_SEARCH_URL = 'https://dapi.kakao.com/v3/search/book'

/** 기획: 페이지당 10개 */
export const PAGE_SIZE = 10
/** 카카오 API가 허용하는 마지막 페이지 */
export const MAX_PAGE = 50

export class BookSearchError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`책 검색 실패 (${status})`)
    this.status = status
  }
}

/** 사용자가 다음에 무엇을 하면 되는지 알 수 있게 원인별로 안내한다 */
export function getSearchErrorMessage(error: unknown) {
  // 서버의 응답을 받지 못한 경우
  if (!(error instanceof BookSearchError)) return '네트워크 연결을 확인한 뒤 다시 시도해 주세요.'

  switch (error.status) {
    case 401:
    case 403:
      return 'API 키가 올바르지 않습니다. .env의 VITE_KAKAO_REST_API_KEY를 확인해 주세요.'
    case 429:
      return '요청이 많아 잠시 검색할 수 없습니다. 조금 뒤에 다시 시도해 주세요.'
    default:
      return '검색 결과를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
  }
}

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

  if (!response.ok) throw new BookSearchError(response.status)

  return (await response.json()) as BookSearchResponse
}
