import { useCallback, useState } from 'react'
import { PAGE_SIZE } from '../api/books'
import { BookList } from '../components/BookList'
import { EmptyState } from '../components/EmptyState'
import { InfiniteScrollTrigger } from '../components/InfiniteScrollTrigger'
import { ResultCount } from '../components/ResultCount'
import { useFavoritesStore } from '../stores/favorites'

export function FavoritesPage() {
  const favorites = useFavoritesStore((state) => state.books)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const showMore = useCallback(() => setVisibleCount((prev) => prev + PAGE_SIZE), [])

  return (
    <>
      <h1 className="text-title2 leading-9 text-text-title">내가 찜한 책</h1>
      <section aria-label="찜한 책 목록" className="mt-6">
        <ResultCount label="찜한 책" count={favorites.length} />
        {favorites.length === 0 ? (
          <EmptyState message="찜한 책이 없습니다." />
        ) : (
          <div className="mt-9">
            <BookList books={favorites.slice(0, visibleCount)} />
            {visibleCount < favorites.length && (
              <InfiniteScrollTrigger key={visibleCount} onReach={showMore} />
            )}
          </div>
        )}
      </section>
    </>
  )
}
