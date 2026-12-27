import { Navigate, type RouteObject } from 'react-router'
import { ErrorFallback } from './components/ErrorFallback'
import { Layout } from './components/Layout'
import { FavoritesPage } from './pages/FavoritesPage'
import { SearchPage } from './pages/SearchPage'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        // Layout 안쪽에서 오류를 잡아, 화면에 문제가 생겨도 헤더의 메뉴는 계속 쓸 수 있다
        errorElement: <ErrorFallback />,
        children: [
          { path: '/', element: <SearchPage /> },
          { path: '/favorites', element: <FavoritesPage /> },
          { path: '*', element: <Navigate to="/" replace /> },
        ],
      },
    ],
  },
]
