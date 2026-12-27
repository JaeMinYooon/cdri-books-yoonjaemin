interface BookListSkeletonProps {
  count: number
  /** 화면을 볼 수 없는 사용자에게 읽어 줄 안내 문구 */
  label: string
}

/** 접힌 책 항목(BookSummary)과 높이와 배치를 맞춰, 결과가 나타날 때 화면이 밀리지 않게 한다 */
export function BookListSkeleton({ count, label }: BookListSkeletonProps) {
  return (
    <div role="status">
      <span className="sr-only">{label}</span>
      <ul aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="border-b border-divider">
            <div className="flex h-[99px] items-center pr-4 pl-12 max-md:h-40 max-md:flex-wrap max-md:content-center max-md:gap-3 max-md:px-0">
              <Bar className="h-[68px] w-12" />
              <div className="ml-12 flex min-w-0 flex-1 items-center gap-4 max-md:ml-0 max-md:flex-col max-md:items-start max-md:gap-2">
                <Bar className="h-[18px] w-40 max-w-full rounded" />
                <Bar className="h-3.5 w-20 rounded" />
              </div>
              <Bar className="mr-14 ml-4 h-[18px] w-[76px] rounded max-md:mx-0" />
              <div className="flex gap-2 max-md:w-full max-md:justify-end">
                <Bar className="h-12 w-[115px] rounded-lg max-md:w-24" />
                <Bar className="h-12 w-[115px] rounded-lg max-md:w-24" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Bar({ className }: { className: string }) {
  return <div className={`shrink-0 bg-light-gray ${className}`} />
}
