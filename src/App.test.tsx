import { screen, waitFor, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { useFavoritesStore } from './stores/favorites'
import { createBook, mockBookApi, renderApp } from './test/renderApp'

const createBooks = (count: number) => Array.from({ length: count }, (_, index) => createBook(index + 1))

async function search(user: UserEvent, keyword: string) {
  const input = screen.getByLabelText('도서 검색어')
  await user.clear(input)
  await user.type(input, `${keyword}{Enter}`)
}

const getTitles = () => screen.queryAllByRole('heading', { level: 3 }).map((title) => title.textContent)

describe('도서 검색', () => {
  it('Enter를 눌러야 검색하고, 결과 10개와 총 개수를 보여준다', async () => {
    const { requests } = mockBookApi(createBooks(21))
    const { user } = renderApp()

    await user.type(screen.getByLabelText('도서 검색어'), '리액트')
    expect(requests).toHaveLength(0)

    await user.keyboard('{Enter}')
    await screen.findByText('책 1')
    expect(requests).toEqual([{ query: '리액트', page: '1', size: '10' }])
    expect(getTitles()).toHaveLength(10)
    expect(screen.getByText('21')).toBeTruthy()
  })

  it('목록 끝에 닿으면 다음 페이지를 이어 붙인다', async () => {
    let reachEnd = () => {}
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          reachEnd = () => callback([{ isIntersecting: true }])
        }
        observe() {}
        disconnect() {}
      },
    )
    mockBookApi(createBooks(12))
    renderApp('/?query=리액트')
    await screen.findByText('책 1')

    reachEnd()
    await screen.findByText('책 12')
    expect(getTitles()).toHaveLength(12)
  })

  it('결과가 없으면 안내 문구를 보여준다', async () => {
    mockBookApi([])
    renderApp('/?query=없는책')
    expect(await screen.findByText('검색된 결과가 없습니다.')).toBeTruthy()
  })

  it('검색 기록을 눌러 다시 검색하고, 하나씩 지울 수 있다', async () => {
    const { requests } = mockBookApi(createBooks(1))
    const { user } = renderApp()
    await search(user, '하루키')
    await search(user, '리액트')

    await user.click(screen.getByLabelText('도서 검색어'))
    await user.click(screen.getByRole('button', { name: '하루키' }))
    expect(screen.getByLabelText<HTMLInputElement>('도서 검색어').value).toBe('하루키')
    expect(requests.map(({ query }) => query)).toEqual(['하루키', '리액트']) // 다시 찾은 검색어는 캐시를 쓴다

    await user.click(screen.getByLabelText('도서 검색어'))
    await user.click(screen.getByRole('button', { name: '리액트 검색 기록 삭제' }))
    expect(screen.queryByRole('button', { name: '리액트' })).toBeNull()
  })
})

describe('상세 검색', () => {
  it('전체 검색과 상세 검색은 한쪽을 실행하면 다른 쪽이 초기화된다', async () => {
    const { requests } = mockBookApi(createBooks(1))
    const { user } = renderApp('/?query=리액트')
    await screen.findByText('책 1')

    await user.click(screen.getByRole('button', { name: '상세검색' }))
    await user.click(screen.getByRole('button', { name: '검색 조건: 제목' }))
    await user.click(screen.getByRole('button', { name: '저자명' }))
    await user.type(screen.getByLabelText('상세 검색어'), '하루키')
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    await waitFor(() => expect(requests.at(-1)).toMatchObject({ query: '하루키', target: 'person' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByLabelText<HTMLInputElement>('도서 검색어').value).toBe('')

    await search(user, '타입스크립트')
    await waitFor(() => expect(requests.at(-1)).toEqual({ query: '타입스크립트', page: '1', size: '10' }))
    await user.click(screen.getByRole('button', { name: '상세검색' }))
    expect(screen.getByLabelText<HTMLInputElement>('상세 검색어').value).toBe('')
    expect(screen.getByRole('button', { name: '검색 조건: 제목' })).toBeTruthy()
  })
})

describe('상세보기', () => {
  it('할인가가 있을 때만 할인가를 보여주고, 구매하기는 새 탭으로 연다', async () => {
    mockBookApi([createBook(1), createBook(2, { sale_price: -1 })])
    const { user } = renderApp('/?query=리액트')
    await screen.findByText('책 1')
    const [discounted, regular] = within(screen.getByLabelText('검색 결과')).getAllByRole('listitem')

    await user.click(within(discounted).getByRole('button', { name: '상세보기' }))
    expect(within(discounted).getByText('책 1의 소개')).toBeTruthy()
    expect(within(discounted).getByText('할인가')).toBeTruthy()
    expect(within(discounted).getByText('14,400원')).toBeTruthy()

    await user.click(within(regular).getByRole('button', { name: '상세보기' }))
    expect(within(regular).queryByText('할인가')).toBeNull()
    expect(within(regular).getByText('16,000원')).toBeTruthy()

    const buyLink = within(regular).getByRole<HTMLAnchorElement>('link', { name: '구매하기' })
    expect(buyLink.href).toBe('https://example.com/2')
    expect(buyLink.target).toBe('_blank')
  })
})

describe('찜하기와 화면 이동', () => {
  it('찜한 책이 찜 목록에 나오고, 다시 누르면 사라진다', async () => {
    mockBookApi(createBooks(2))
    const { user } = renderApp('/?query=리액트')
    await user.click(await screen.findByRole('button', { name: '책 2 찜하기' }))
    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))
    expect(getTitles()).toEqual(['책 2'])

    await user.click(screen.getByRole('button', { name: '책 2 찜하기' }))
    expect(screen.getByText('찜한 책이 없습니다.')).toBeTruthy()
  })

  it('찜 목록에 다녀와도 검색 결과와 펼친 상세보기가 그대로이고, 다시 요청하지 않는다', async () => {
    const { requests } = mockBookApi(createBooks(2))
    const { user, router } = renderApp('/?query=리액트')
    await screen.findByText('책 1')
    await user.click(screen.getAllByRole('button', { name: '상세보기' })[0])

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))
    await user.click(screen.getByRole('link', { name: '도서 검색' }))
    expect(getTitles()).toEqual(['책 1', '책 2'])
    expect(screen.getByText('책 1의 소개')).toBeTruthy()
    expect(requests).toHaveLength(1)

    // 검색 화면에서 한 번 더 누르면 초기 화면으로 돌아간다
    await user.click(screen.getByRole('link', { name: '도서 검색' }))
    expect(router.state.location.search).toBe('')
    expect(getTitles()).toEqual([])
  })
})

describe('오류 처리', () => {
  it('API 키가 잘못되면 재시도 없이 원인을 알려주고, 다시 시도하면 복구된다', async () => {
    const { fetchMock } = mockBookApi(createBooks(1))
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 401 }))
    const { user } = renderApp('/?query=리액트')

    expect(await screen.findByText(/API 키가 올바르지 않습니다/)).toBeTruthy()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: '다시 시도' }))
    expect(await screen.findByText('책 1')).toBeTruthy()
  })

  it('화면을 그리다 오류가 나도 메뉴는 남아 다른 화면으로 갈 수 있다', async () => {
    // React와 라우터가 남기는 오류 로그가 테스트 결과를 가리지 않게 한다
    vi.spyOn(console, 'error').mockImplementation(() => {})
    mockBookApi([])
    // 저장된 데이터가 깨진 상황
    useFavoritesStore.setState({ books: [createBook(1, { authors: undefined })] })
    const { user } = renderApp('/favorites')

    expect(await screen.findByText('화면을 표시하지 못했습니다')).toBeTruthy()
    await user.click(screen.getByRole('link', { name: '도서 검색' }))
    expect(screen.getByLabelText('도서 검색어')).toBeTruthy()
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
