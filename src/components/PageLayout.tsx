import { NavLink, Outlet } from 'react-router-dom'

export function PageLayout() {
  return (
    <div className="app">
      <header className="app-header">
        <NavLink to="/" className="app-brand">
          FAQ Helper
        </NavLink>
        <nav className="app-nav" aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
