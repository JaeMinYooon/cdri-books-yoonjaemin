import { useCallback, type ReactNode } from 'react'
import { getSearchErrorMessage, PAGE_SIZE } from '../api/books'
import { BookList } from '../components/BookList'
import { BookListSkeleton } from '../components/BookListSkeleton'
import { Button } from '../components/Button'
import { DetailSearch } from '../components/DetailSearch'
import { EmptyState } from '../components/EmptyState'
import { InfiniteScrollTrigger } from '../components/InfiniteScrollTrigger'
import { ResultCount } from '../components/ResultCount'
import { SearchBox } from '../components/SearchBox'
import { useBookSearch } from '../hooks/useBookSearch'
import { useSearchCondition } from '../hooks/useSearchCondition'

export function SearchPage() {
  const { query, target, search } = useSearchCondition()
  const isDetailSearch = target !== undefined

  return (
    <>
      <h1 className="text-title2 leading-9 text-text-title">도서 검색</h1>
      <div className="relative mt-4 flex items-center gap-4">
        {/* 조건이 바뀌면 key가 달라져 입력값이 초기화된다. 상세 검색 중에는 전체 검색어를 비운다 */}
        <SearchBox
          key={isDetailSearch ? `detail:${target}:${query}` : `all:${query}`}
          initialQuery={isDetailSearch ? '' : query}
          onSearch={(nextQuery) => search({ query: nextQuery })}
        />
        <DetailSearch
          initialTarget={target}
          initialQuery={isDetailSearch ? query : ''}
          onSearch={(nextTarget, nextQuery) => search({ query: nextQuery, target: nextTarget })}
        />
      </div>
      <SearchResult />
    </>
  )
}

function SearchResult() {
  const { query, target } = useSearchCondition()
  const {
    data,
    error,
    isLoading,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearch({ query, target })

  const handleReachEnd = useCallback(() => {
    // 이미 요청 중이면 그 요청을 취소하지 않고 그대로 둔다
    fetchNextPage({ cancelRefetch: false })
  }, [fetchNextPage])

  const books = data?.books ?? []

  return (
    <section aria-label="검색 결과" className="mt-6">
      <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} isLoading={isLoading} />

      {isLoading && (
        <div className="mt-9">
          <BookListSkeleton count={PAGE_SIZE} label="검색 중입니다." />
        </div>
      )}

      {isError && !data && (
        <StatusMessage>
          {getSearchErrorMessage(error)}
          <Button className="px-5" onClick={() => refetch()}>
            다시 시도
          </Button>
        </StatusMessage>
      )}

      {!isLoading && !isError && books.length === 0 && <EmptyState message="검색된 결과가 없습니다." />}

      {books.length > 0 && (
        <div className="mt-9">
          <BookList books={books} />
          {isFetchNextPageError ? (
            <StatusMessage>
              {getSearchErrorMessage(error)}
              <Button className="px-5" onClick={() => fetchNextPage()}>
                다시 시도
              </Button>
            </StatusMessage>
          ) : (
            // 응답이 올 때마다 다시 마운트되어, 화면이 다 안 찼으면 이어서 다음 페이지를 요청한다
            hasNextPage && !isFetchingNextPage && <InfiniteScrollTrigger onReach={handleReachEnd} />
          )}
          {isFetchingNextPage && <BookListSkeleton count={3} label="다음 결과를 불러오는 중입니다." />}
        </div>
      )}
    </section>
  )
}

function StatusMessage({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-10 text-caption text-text-secondary">
      {children}
    </div>
  )
}
