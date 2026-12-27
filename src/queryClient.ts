import { QueryClient } from '@tanstack/react-query'
import { BookSearchError } from './api/books'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // 책 정보는 자주 바뀌지 않으므로 5분 동안은 캐시를 그대로 쓴다
        staleTime: 5 * 60 * 1000,
        // 다른 화면에 다녀와도 불러온 목록과 스크롤을 되살릴 수 있게 30분 동안 캐시를 남겨 둔다
        gcTime: 30 * 60 * 1000,
        // 키 오류처럼 다시 보내도 결과가 같은 4xx 오류는 재시도하지 않는다
        retry: (failureCount, error) => {
          const isClientError = error instanceof BookSearchError && error.status < 500
          return !isClientError && failureCount < 1
        },
        refetchOnWindowFocus: false,
      },
    },
  })
}
