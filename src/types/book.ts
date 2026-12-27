/** 카카오 책 검색 API의 문서 1건 중 화면에서 쓰는 필드 */
export interface Book {
  isbn: string
  title: string
  authors: string[]
  contents: string
  publisher: string
  /** 정가 */
  price: number
  /** 판매가. 판매 정보가 없으면 0 이하의 값이 올 수 있다 */
  sale_price: number
  thumbnail: string
  /** 다음 책 상세페이지 */
  url: string
}

export interface BookSearchResponse {
  meta: {
    total_count: number
    pageable_count: number
    is_end: boolean
  }
  documents: Book[]
}

export type SearchTarget = 'title' | 'person' | 'publisher'

/** target이 없으면 전체 검색, 있으면 상세 검색 */
export interface BookSearchCondition {
  query: string
  target?: SearchTarget
}
