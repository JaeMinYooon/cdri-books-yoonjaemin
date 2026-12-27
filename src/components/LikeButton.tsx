import likeFillSmall from '../assets/icon-like-fill-sm.svg'
import likeFill from '../assets/icon-like-fill.svg'
import likeLineSmall from '../assets/icon-like-line-sm.svg'
import likeLine from '../assets/icon-like-line.svg'
import { useFavoritesStore } from '../stores/favorites'
import type { Book } from '../types/book'
import { getBookId } from '../utils/book'

interface LikeButtonProps {
  book: Book
  size: 'sm' | 'lg'
}

export function LikeButton({ book, size }: LikeButtonProps) {
  // 이 책의 찜 여부만 구독해서, 다른 책을 찜해도 이 버튼은 다시 렌더링되지 않는다
  const isFavorite = useFavoritesStore(({ books }) =>
    books.some((item) => getBookId(item) === getBookId(book)),
  )
  const toggle = useFavoritesStore((state) => state.toggle)

  const isSmall = size === 'sm'
  const fillIcon = isSmall ? likeFillSmall : likeFill
  const lineIcon = isSmall ? likeLineSmall : likeLine

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={`${book.title} 찜하기`}
      onClick={() => toggle(book)}
      className={`absolute ${isSmall ? 'top-0 right-0' : 'top-2 right-2'}`}
    >
      <img
        src={isFavorite ? fillIcon : lineIcon}
        alt=""
        width={isSmall ? 16 : 24}
        height={isSmall ? 16 : 24}
      />
    </button>
  )
}
