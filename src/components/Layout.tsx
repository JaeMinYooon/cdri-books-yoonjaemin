import { Outlet, ScrollRestoration } from 'react-router'
import { getScrollKey } from '../utils/navigation'
import { Header } from './Header'

export function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[992px] px-4 pt-20 pb-24 max-md:pt-8">
        <Outlet />
      </main>
      <ScrollRestoration getKey={getScrollKey} />
    </>
  )
}
