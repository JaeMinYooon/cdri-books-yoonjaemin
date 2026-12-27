import { NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/favorites', label: '내가 찜한 책' },
]

/** 페이지를 이동하지 않으므로 검색 결과와 찜 목록이 그대로 유지된다 */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 mx-auto flex h-20 max-w-[1920px] items-center justify-between gap-6 bg-white px-4 lg:px-[8.33%]">
      <button
        type="button"
        aria-label="CERTICOS BOOKS, 맨 위로 이동"
        onClick={scrollToTop}
        className="text-title1 whitespace-nowrap max-sm:text-caption max-sm:font-bold"
      >
        CERTICOS BOOKS
      </button>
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
