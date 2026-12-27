interface ResultCountProps {
  label: string
  count: number
  /** 불러오는 동안 '총 0건'으로 잘못 보이지 않도록 숫자를 가린다 */
  isLoading?: boolean
}

export function ResultCount({ label, count, isLoading = false }: ResultCountProps) {
  return (
    <p className="flex gap-4 text-caption" aria-live="polite">
      <span>{label}</span>
      {isLoading ? (
        <span aria-hidden="true" className="h-6 w-14 animate-pulse rounded bg-light-gray motion-reduce:animate-none" />
      ) : (
        <span>
          총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
        </span>
      )}
    </p>
  )
}
