import bookIcon from '../assets/icon-book.png'

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-6 pt-[120px]">
      <img src={bookIcon} alt="" width={80} height={80} />
      <p className="text-caption leading-4 text-text-secondary">{message}</p>
    </div>
  )
}
