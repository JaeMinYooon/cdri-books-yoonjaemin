import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'
import { MAX_PAGE, searchBooks } from '../api/books'
import type { BookSearchCondition, BookSearchResponse } from '../types/book'
import { uniqueBooks } from '../utils/book'

// 컴포넌트 밖에 두어 참조를 고정한다. 데이터가 그대로면 select가 다시 실행되지 않는다
function selectBooks(data: InfiniteData<BookSearchResponse, number>) {
  return {
    totalCount: data.pages[0].meta.total_count,
    books: uniqueBooks(data.pages.flatMap((page) => page.documents)),
  }
}

export function useBookSearch({ query, target }: BookSearchCondition) {
  return useInfiniteQuery({
    queryKey: ['books', { query, target }],
    queryFn: ({ pageParam, signal }) => searchBooks({ query, target, page: pageParam, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages, lastPageParam) =>
      lastPage.meta.is_end || lastPageParam >= MAX_PAGE ? undefined : lastPageParam + 1,
    enabled: query !== '',
    select: selectBooks,
  })
}
