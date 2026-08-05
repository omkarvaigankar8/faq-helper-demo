import { NavLink, Outlet } from 'react-router-dom'
import { Nav } from './Nav'

export function PageLayout() {
  return (
    <div className="app">
      <header className="app-header">
        <NavLink to="/" className="app-brand">
          FAQ Helper
        </NavLink>
        <Nav />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
