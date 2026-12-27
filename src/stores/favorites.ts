import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Book } from '../types/book'
import { getBookId } from '../utils/book'

interface FavoritesState {
  /** 기획: 찜한 시점의 데이터를 보관하므로 id가 아니라 책 정보 전체를 저장한다 */
  books: Book[]
  toggle: (book: Book) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      books: [],
      toggle: (book) =>
        set(({ books }) => {
          const id = getBookId(book)
          const isFavorite = books.some((item) => getBookId(item) === id)
          return {
            books: isFavorite ? books.filter((item) => getBookId(item) !== id) : [book, ...books],
          }
        }),
    }),
    { name: 'favorites' },
  ),
)
