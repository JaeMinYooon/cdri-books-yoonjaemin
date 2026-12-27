import { memo, type ReactNode } from 'react'
import chevronIcon from '../assets/icon-chevron.svg'
import { useExpandedBooksStore } from '../stores/expandedBooks'
import type { Book } from '../types/book'
import { formatPrice, getBookId, getDisplayPrice, hasDiscount } from '../utils/book'
import { BookCover } from './BookCover'
import { Button, LinkButton } from './Button'

interface BookListItemProps {
  book: Book
  /** 같은 책이라도 목록마다 펼침 상태를 따로 갖게 하는 구분값 */
  listKey: string
}

// 다음 페이지가 붙을 때 이미 그려진 항목은 다시 렌더링하지 않는다
export const BookListItem = memo(function BookListItem({ book, listKey }: BookListItemProps) {
  const expandedId = `${listKey}:${getBookId(book)}`
  const isOpen = useExpandedBooksStore(({ ids }) => ids.includes(expandedId))
  const toggle = useExpandedBooksStore((state) => state.toggle)

  const detailButton = (
    <Button
      variant="gray"
      aria-expanded={isOpen}
      onClick={() => toggle(expandedId)}
      className="w-[115px] gap-[5px] max-md:w-24 max-md:text-body2"
    >
      상세보기
      <span className="flex h-2 w-3.5 items-center justify-center">
        <img
          src={chevronIcon}
          alt=""
          className={`h-3.5 w-2 max-w-none ${isOpen ? '-rotate-90' : 'rotate-90'}`}
        />
      </span>
    </Button>
  )

  return (
    <li className="border-b border-divider">
      {isOpen ? (
        <BookDetail book={book} detailButton={detailButton} />
      ) : (
        <BookSummary book={book} detailButton={detailButton} />
      )}
    </li>
  )
})

interface BookViewProps {
  book: Book
  detailButton: ReactNode
}

function BookSummary({ book, detailButton }: BookViewProps) {
  return (
    <div className="flex h-[99px] items-center pr-4 pl-12 max-md:h-auto max-md:flex-wrap max-md:gap-3 max-md:px-0 max-md:py-4">
      <BookCover book={book} size="sm" />
      <div className="ml-12 flex min-w-0 flex-1 items-center gap-4 max-md:ml-0 max-md:flex-col max-md:items-start max-md:gap-1">
        <h2 className="max-w-full truncate text-title3">{book.title}</h2>
        <p className="max-w-[40%] shrink-0 truncate text-body2 text-text-secondary max-md:max-w-full">
          {book.authors.join(', ')}
        </p>
      </div>
      <p className="mr-14 ml-4 text-title3 whitespace-nowrap max-md:mx-0">
        {formatPrice(getDisplayPrice(book))}
      </p>
      <div className="flex gap-2 max-md:w-full max-md:justify-end">
        <LinkButton href={book.url} className="w-[115px] max-md:w-24 max-md:text-body2">
          구매하기
        </LinkButton>
        {detailButton}
      </div>
    </div>
  )
}

function BookDetail({ book, detailButton }: BookViewProps) {
  const isDiscounted = hasDiscount(book)

  return (
    <div className="flex min-h-[343px] pt-6 pr-4 pb-10 pl-[54px] max-md:flex-col max-md:gap-5 max-md:px-0">
      <BookCover book={book} size="lg" />
      <div className="mt-5 ml-8 max-w-[360px] min-w-0 flex-1 max-md:mt-0 max-md:ml-0">
        <div className="flex items-center gap-4">
          <h2 className="text-title3">{book.title}</h2>
          <p className="max-w-[45%] shrink-0 truncate text-body2 text-text-subtitle">{book.authors.join(', ')}</p>
        </div>
        <h3 className="mt-4 text-body2 leading-[26px] font-bold">책 소개</h3>
        <p className="mt-3 text-small whitespace-pre-line">{book.contents || '등록된 책 소개가 없습니다.'}</p>
      </div>
      <div className="mt-0.5 ml-auto flex w-60 shrink-0 flex-col items-end max-md:ml-0 max-md:w-full">
        {detailButton}
        <dl className="mt-auto mr-1 mb-7 flex flex-col items-end gap-2 max-md:mt-5">
          <PriceRow label="원가" price={book.price} isStruck={isDiscounted} />
          {isDiscounted && <PriceRow label="할인가" price={book.sale_price} />}
        </dl>
        <LinkButton href={book.url} className="w-full">
          구매하기
        </LinkButton>
      </div>
    </div>
  )
}

interface PriceRowProps {
  label: string
  price: number
  isStruck?: boolean
}

function PriceRow({ label, price, isStruck = false }: PriceRowProps) {
  return (
    <div className="flex items-center gap-2">
      <dt className="text-small text-text-subtitle">{label}</dt>
      <dd className={`text-title3 ${isStruck ? 'font-[350] line-through' : ''}`}>{formatPrice(price)}</dd>
    </div>
  )
}
