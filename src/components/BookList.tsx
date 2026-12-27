import type { Book } from '../types/book'
import { getBookId } from '../utils/book'
import { BookListItem } from './BookListItem'

export function BookList({ books }: { books: Book[] }) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={getBookId(book)} book={book} />
      ))}
    </ul>
  )
}
