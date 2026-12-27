import { describe, expect, it } from 'vitest'
import type { Book } from '../types/book'
import { formatPrice, getDisplayPrice, getOriginalCover, hasDiscount, uniqueBooks } from './book'

const createBook = (override: Partial<Book> = {}): Book => ({
  isbn: '1',
  title: '책',
  authors: [],
  contents: '',
  publisher: '',
  price: 16000,
  sale_price: 14400,
  thumbnail: '',
  url: 'https://example.com/1',
  ...override,
})

describe('가격', () => {
  it('할인가가 있으면 할인가를 보여준다', () => {
    expect(getDisplayPrice(createBook())).toBe(14400)
  })

  it.each([-1, 0, 16000])('할인가가 %i이면 할인이 없는 것으로 보고 정가를 보여준다', (sale_price) => {
    const book = createBook({ sale_price })
    expect(hasDiscount(book)).toBe(false)
    expect(getDisplayPrice(book)).toBe(16000)
  })

  it('천 단위 구분 기호와 원을 붙인다', () => {
    expect(formatPrice(13300)).toBe('13,300원')
  })
})

describe('uniqueBooks', () => {
  it('같은 책은 한 번만 남기고, isbn이 없으면 url로 구분한다', () => {
    const books = [
      createBook(),
      createBook(),
      createBook({ isbn: '', url: 'a' }),
      createBook({ isbn: '', url: 'b' }),
    ]
    expect(uniqueBooks(books)).toHaveLength(3)
  })
})

describe('getOriginalCover', () => {
  it('미리보기 주소에서 원본 주소를 꺼내 https로 바꾼다', () => {
    const thumbnail =
      'https://search1.kakaocdn.net/thumb/R120x174.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F1%3Ftimestamp%3D2'
    expect(getOriginalCover(thumbnail)).toBe('https://t1.daumcdn.net/lbook/image/1?timestamp=2')
  })

  it.each(['', 'https://example.com/cover.jpg'])('원본 주소가 없으면(%s) 그대로 돌려준다', (thumbnail) => {
    expect(getOriginalCover(thumbnail)).toBe(thumbnail)
  })
})
