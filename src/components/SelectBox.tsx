import { useCallback, useRef, useState } from 'react'
import arrowIcon from '../assets/icon-select-arrow.svg'
import { useDismiss } from '../hooks/useDismiss'

interface SelectBoxProps<T extends string> {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

/** 시안처럼 현재 값을 뺀 나머지 선택지만 펼쳐 보여준다 */
export function SelectBox<T extends string>({ label, options, value, onChange }: SelectBoxProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setIsOpen(false), [])
  useDismiss(ref, isOpen, close)

  const selected = options.find((option) => option.value === value)

  return (
    <div ref={ref} className="relative w-[100px] shrink-0">
      <button
        type="button"
        aria-label={`${label}: ${selected?.label}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-1 pl-2 text-body2 font-bold"
      >
        {selected?.label}
        <img src={arrowIcon} alt="" width={20} height={20} />
      </button>
      {isOpen && (
        <ul className="absolute top-[42px] left-0 z-10 w-full bg-white shadow-dropdown">
          {options
            .filter((option) => option.value !== value)
            .map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    close()
                  }}
                  className="h-[30px] w-full px-2 text-left text-body2 text-text-subtitle hover:bg-light-gray"
                >
                  {option.label}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}
