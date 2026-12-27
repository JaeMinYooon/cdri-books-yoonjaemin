import { useCallback, useRef, useState, type FormEvent } from 'react'
import closeIcon from '../assets/icon-popup-close.svg'
import { useDismiss } from '../hooks/useDismiss'
import type { SearchTarget } from '../types/book'
import { Button } from './Button'
import { SelectBox } from './SelectBox'

const TARGET_OPTIONS = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
] as const satisfies readonly { value: SearchTarget; label: string }[]

interface DetailSearchProps {
  initialTarget?: SearchTarget
  initialQuery: string
  onSearch: (target: SearchTarget, query: string) => void
}

export function DetailSearch({ onSearch, ...initialValues }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setIsOpen(false), [])
  useDismiss(ref, isOpen, close)

  return (
    <div ref={ref} className="sm:relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-[35px] w-[72px] rounded-lg border border-text-subtitle text-body2 text-text-subtitle hover:bg-light-gray"
      >
        상세검색
      </button>
      {isOpen && (
        <DetailSearchPopup
          {...initialValues}
          onClose={close}
          onSearch={(target, query) => {
            close()
            onSearch(target, query)
          }}
        />
      )}
    </div>
  )
}

interface DetailSearchPopupProps extends DetailSearchProps {
  onClose: () => void
}

// 열릴 때마다 새로 마운트되므로, 전체 검색 후에는 입력하던 조건이 남지 않는다
function DetailSearchPopup({ initialTarget = 'title', initialQuery, onSearch, onClose }: DetailSearchPopupProps) {
  const [target, setTarget] = useState<SearchTarget>(initialTarget)
  const [value, setValue] = useState(initialQuery)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const query = value.trim()
    if (query) onSearch(target, query)
  }

  return (
    <div
      role="dialog"
      aria-label="상세검색"
      className="absolute top-[calc(100%+15px)] z-20 h-40 w-[360px] max-w-full rounded-lg bg-white px-6 pt-9 shadow-popup max-sm:right-0 sm:left-1/2 sm:max-w-none sm:-translate-x-1/2 max-lg:sm:right-0 max-lg:sm:left-auto max-lg:sm:translate-x-0 lg:ml-[-54px]"
    >
      <button type="button" aria-label="닫기" onClick={onClose} className="absolute top-2 right-2 grid size-5 place-items-center">
        <img src={closeIcon} alt="" className="size-[11.67px]" />
      </button>
      <form onSubmit={handleSubmit}>
        <div className="flex gap-1">
          <SelectBox label="검색 조건" options={TARGET_OPTIONS} value={target} onChange={setTarget} />
          <input
            type="text"
            aria-label="상세 검색어"
            placeholder="검색어 입력"
            autoFocus
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="h-9 min-w-0 flex-1 border-b border-primary px-2.5 text-body2 outline-none placeholder:text-text-subtitle"
          />
        </div>
        <Button type="submit" className="mt-4 h-9! w-full text-body2!">
          검색하기
        </Button>
      </form>
    </div>
  )
}
