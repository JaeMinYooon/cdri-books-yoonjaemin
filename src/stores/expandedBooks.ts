import { create } from 'zustand'

interface ExpandedBooksState {
  /** 상세보기를 펼친 항목의 id 목록 */
  ids: string[]
  toggle: (id: string) => void
}

/**
 * 화면을 떠나면 컴포넌트의 상태는 사라지므로, 펼침 여부를 컴포넌트 밖에 둔다.
 * 새로고침하면 접힌 상태로 시작하도록 localStorage에는 저장하지 않는다
 */
export const useExpandedBooksStore = create<ExpandedBooksState>()((set) => ({
  ids: [],
  toggle: (id) =>
    set(({ ids }) => ({
      ids: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    })),
}))
