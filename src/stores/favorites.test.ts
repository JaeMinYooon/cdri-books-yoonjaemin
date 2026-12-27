import { beforeEach, describe, expect, it } from 'vitest'
import type { Book } from '../types/book'
import { useFavoritesStore } from './favorites'

const book: Book = {
  isbn: '8937434482 9788937434488',
  title: '노르웨이의 숲',
  authors: ['무라카미 하루키'],
  contents: '',
  publisher: '민음사',
  price: 16000,
  sale_price: 14400,
  thumbnail: '',
  url: 'https://example.com/1',
}

const { toggle } = useFavoritesStore.getState()
const getBooks = () => useFavoritesStore.getState().books

describe('찜하기', () => {
  beforeEach(() => useFavoritesStore.setState({ books: [] }))

  it('한 번 누르면 추가하고 다시 누르면 해제한다', () => {
    toggle(book)
    expect(getBooks()).toEqual([book])

    toggle(book)
    expect(getBooks()).toEqual([])
  })

  it('API 데이터가 바뀌어도 찜한 시점의 데이터를 유지하고, 같은 책으로 해제된다', () => {
    toggle(book)
    const changed = { ...book, sale_price: 10000 }
    expect(getBooks()[0].sale_price).toBe(14400)

    toggle(changed)
    expect(getBooks()).toEqual([])
  })
})
