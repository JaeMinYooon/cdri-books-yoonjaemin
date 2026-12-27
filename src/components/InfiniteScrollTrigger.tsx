import { useEffect, useRef } from 'react'

interface InfiniteScrollTriggerProps {
  onReach: () => void
}

/** 목록 끝에 두는 감지용 요소. 화면 아래 200px 안으로 들어오면 다음 페이지를 요청한다 */
export function InfiniteScrollTrigger({ onReach }: InfiniteScrollTriggerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onReach()
      },
      { rootMargin: '200px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [onReach])

  return <div ref={ref} className="h-px" />
}
