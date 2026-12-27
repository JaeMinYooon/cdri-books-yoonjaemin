import type { Book } from '../types/book'

/** isbn이 비어 있는 문서도 있어 상세페이지 URL로 대신 구분한다 */
export function getBookId(book: Book) {
  return book.isbn.trim() || book.url
}

export function hasDiscount(book: Book) {
  return book.sale_price > 0 && book.sale_price < book.price
}

export function getDisplayPrice(book: Book) {
  return hasDiscount(book) ? book.sale_price : book.price
}

export function formatPrice(price: number) {
  return `${price.toLocaleString('ko-KR')}원`
}

/** 검색 중 순위가 바뀌면 다음 페이지에 같은 책이 다시 올 수 있어 중복을 걸러낸다 */
export function uniqueBooks(books: Book[]) {
  return [...new Map(books.map((book) => [getBookId(book), book])).values()]
}

/**
 * API의 thumbnail은 120px 폭의 미리보기라 크게 보여주면 흐리다.
 * 주소의 fname 파라미터에 담긴 원본 이미지 주소를 꺼내고, 없으면 미리보기를 그대로 쓴다
 */
export function getOriginalCover(thumbnail: string) {
  if (!URL.canParse(thumbnail)) return thumbnail
  const original = new URL(thumbnail).searchParams.get('fname')
  return original ? original.replace(/^http:/, 'https:') : thumbnail
}
