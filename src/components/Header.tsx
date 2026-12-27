import type { MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/favorites', label: '내가 찜한 책' },
]

export function Header() {
  const { pathname } = useLocation()

  const handleLogoClick = (event: MouseEvent) => {
    // 검색 화면에서는 이동하지 않고, 결과를 유지한 채 맨 위로 올라간다
    if (pathname !== '/') return
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-30 mx-auto flex h-20 max-w-[1920px] items-center justify-between gap-6 bg-white px-4 lg:px-[8.33%]">
      <Link
        to="/"
        onClick={handleLogoClick}
        className="text-title1 whitespace-nowrap max-sm:text-caption max-sm:font-bold"
      >
        CERTICOS BOOKS
      </Link>
      <nav className="flex gap-14 max-sm:gap-5 lg:absolute lg:left-[39.95%]">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b pt-2 pb-[7px] text-body1 whitespace-nowrap max-sm:text-body2 ${isActive ? 'border-primary' : 'border-transparent'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
