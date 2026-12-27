import { Button } from './Button'

/** 화면을 그리다가 예상하지 못한 오류가 났을 때 본문 자리에 보여준다 */
export function ErrorFallback() {
  return (
    <div role="alert" className="flex flex-col items-center gap-6 pt-[120px] text-center">
      <div>
        <h1 className="text-title2 text-text-title">화면을 표시하지 못했습니다</h1>
        <p className="mt-3 text-caption text-text-secondary">
          다시 시도하거나, 위 메뉴에서 다른 화면으로 이동해 주세요.
        </p>
      </div>
      <Button className="px-5" onClick={() => window.location.reload()}>
        다시 시도
      </Button>
    </div>
  )
}
