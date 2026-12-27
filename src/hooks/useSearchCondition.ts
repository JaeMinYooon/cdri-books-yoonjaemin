import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import type { BookSearchCondition, SearchTarget } from '../types/book'

const TARGETS: readonly string[] = ['title', 'person', 'publisher'] satisfies SearchTarget[]

function isSearchTarget(value: string | null): value is SearchTarget {
  return value !== null && TARGETS.includes(value)
}

/**
 * 검색 조건을 URL 쿼리스트링 한 곳에서 관리한다.
 * 조건이 항상 하나뿐이라 전체 검색과 상세 검색이 동시에 적용될 수 없고,
 * 새로고침이나 뒤로 가기를 해도 검색 결과가 유지된다.
 */
export function useSearchCondition() {
  const [searchParams, setSearchParams] = useSearchParams()

  const targetParam = searchParams.get('target')
  const query = searchParams.get('query')?.trim() ?? ''
  const target = isSearchTarget(targetParam) ? targetParam : undefined

  const search = useCallback(
    (condition: BookSearchCondition) => {
      setSearchParams({
        query: condition.query,
        ...(condition.target && { target: condition.target }),
      })
    },
    [setSearchParams],
  )

  return { query, target, search }
}
