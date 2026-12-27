import { useCallback, useRef, useState, type FormEvent } from 'react'
import closeIcon from '../assets/icon-close.svg'
import searchIcon from '../assets/icon-search.svg'
import { useDismiss } from '../hooks/useDismiss'
import { useSearchHistoryStore } from '../stores/searchHistory'

interface SearchBoxProps {
  initialQuery: string
  onSearch: (query: string) => void
}

export function SearchBox({ initialQuery, onSearch }: SearchBoxProps) {
  const [value, setValue] = useState(initialQuery)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const { keywords, add, remove } = useSearchHistoryStore()

  const containerRef = useRef<HTMLDivElement>(null)
  const closeHistory = useCallback(() => setIsHistoryOpen(false), [])
  useDismiss(containerRef, isHistoryOpen, closeHistory)

  const submit = (keyword: string) => {
    const query = keyword.trim()
    if (!query) return
    setValue(query)
    add(query)
    closeHistory()
    onSearch(query)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit(value)
  }

  const showHistory = isHistoryOpen && keywords.length > 0

  return (
    <div ref={containerRef} className="relative z-10 h-[50px] max-w-[480px] flex-1">
      <div className="absolute inset-x-0 top-0 rounded-[25px] bg-light-gray">
        <form role="search" onSubmit={handleSubmit} className="flex h-[50px] items-center gap-[11px] pr-6 pl-2.5">
          <img src={searchIcon} alt="" width={30} height={30} />
          <input
            type="text"
            aria-label="도서 검색어"
            placeholder="검색어를 입력하세요"
            autoComplete="off"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setIsHistoryOpen(true)}
            onClick={() => setIsHistoryOpen(true)}
            className="h-full min-w-0 flex-1 text-caption text-black outline-none placeholder:text-text-subtitle"
          />
        </form>
        {showHistory && (
          <ul aria-label="검색 기록" className="flex flex-col gap-4 pt-3 pr-[25px] pb-6 pl-[51px]">
            {keywords.map((keyword) => (
              <li key={keyword} className="flex items-center justify-between gap-4 text-caption text-text-subtitle">
                <button type="button" onClick={() => submit(keyword)} className="min-w-0 flex-1 truncate text-left">
                  {keyword}
                </button>
                <button type="button" aria-label={`${keyword} 검색 기록 삭제`} onClick={() => remove(keyword)}>
                  <img src={closeIcon} alt="" width={24} height={24} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
