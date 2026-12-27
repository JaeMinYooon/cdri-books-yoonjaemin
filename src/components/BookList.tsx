import { useLocation } from 'react-router'
import type { Book } from '../types/book'
import { getBookId } from '../utils/book'
import { getScrollKey } from '../utils/navigation'
import { BookListItem } from './BookListItem'

export function BookList({ books }: { books: Book[] }) {
  // 스크롤과 같은 키를 써서, 스크롤이 복원되는 화면에서는 펼침 상태도 함께 복원된다
  const listKey = getScrollKey(useLocation())

  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={getBookId(book)} book={book} listKey={listKey} />
      ))}
    </ul>
  )
}
