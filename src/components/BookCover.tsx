import { useState } from 'react'
import type { Book } from '../types/book'
import { getOriginalCover } from '../utils/book'
import { LikeButton } from './LikeButton'

interface BookCoverProps {
  book: Book
  size: 'sm' | 'lg'
}

export function BookCover({ book, size }: BookCoverProps) {
  const [isOriginalFailed, setIsOriginalFailed] = useState(false)
  const showOriginal = size === 'lg' && !isOriginalFailed

  return (
    <div className={`relative shrink-0 bg-light-gray ${size === 'sm' ? 'h-[68px] w-12' : 'h-[280px] w-[210px]'}`}>
      {book.thumbnail && (
        <img
          src={showOriginal ? getOriginalCover(book.thumbnail) : book.thumbnail}
          alt={`${book.title} 표지`}
          width={size === 'sm' ? 48 : 210}
          height={size === 'sm' ? 68 : 280}
          loading="lazy"
          onError={() => setIsOriginalFailed(true)}
          className="size-full object-cover"
        />
      )}
      <LikeButton book={book} size={size} />
    </div>
  )
}
