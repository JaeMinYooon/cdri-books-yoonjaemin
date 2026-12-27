import { QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { vi } from 'vitest'
import { createQueryClient } from '../queryClient'
import { routes } from '../routes'
import type { Book } from '../types/book'

export function createBook(index: number, override: Partial<Book> = {}): Book {
  return {
    isbn: String(index),
    title: `책 ${index}`,
    authors: ['저자'],
    contents: `책 ${index}의 소개`,
    publisher: '출판사',
    price: 16000,
    sale_price: 14400,
    thumbnail: '',
    url: `https://example.com/${index}`,
    ...override,
  }
}

/** 카카오 API 대신 응답하고, 어떤 조건으로 요청했는지 기록한다 */
export function mockBookApi(books: Book[]) {
  const requests: Record<string, string>[] = []
  const fetchMock = vi.fn(async (url: string) => {
    const params = Object.fromEntries(new URL(url).searchParams)
    requests.push(params)
    const end = Number(params.page) * Number(params.size)
    return Response.json({
      meta: { total_count: books.length, pageable_count: books.length, is_end: end >= books.length },
      documents: books.slice(end - Number(params.size), end),
    })
  })
  vi.stubGlobal('fetch', fetchMock)
  return { requests, fetchMock }
}

/** 실제 앱과 같은 라우트와 쿼리 설정으로 화면을 띄운다 */
export function renderApp(path = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <QueryClientProvider client={createQueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
  return { router, user: userEvent.setup() }
}
