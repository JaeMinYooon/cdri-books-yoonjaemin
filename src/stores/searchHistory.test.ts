import { beforeEach, describe, expect, it } from 'vitest'
import { MAX_HISTORY, useSearchHistoryStore } from './searchHistory'

const { add, remove } = useSearchHistoryStore.getState()
const getKeywords = () => useSearchHistoryStore.getState().keywords

describe('검색 기록', () => {
  beforeEach(() => useSearchHistoryStore.setState({ keywords: [] }))

  it('최대 8개까지 저장하고 오래된 것부터 지운다', () => {
    for (let i = 1; i <= MAX_HISTORY + 1; i += 1) add(`검색어${i}`)

    expect(getKeywords()).toHaveLength(8)
    expect(getKeywords()[0]).toBe('검색어9')
    expect(getKeywords()).not.toContain('검색어1')
  })

  it('같은 검색어는 중복 저장하지 않고 맨 앞으로 옮긴다', () => {
    add('하루키')
    add('리액트')
    add('하루키')

    expect(getKeywords()).toEqual(['하루키', '리액트'])
  })

  it('하나씩 삭제하고, localStorage에도 반영한다', () => {
    add('하루키')
    add('리액트')
    remove('하루키')

    expect(getKeywords()).toEqual(['리액트'])
    expect(localStorage.getItem('search-history')).toContain('리액트')
    expect(localStorage.getItem('search-history')).not.toContain('하루키')
  })
})
