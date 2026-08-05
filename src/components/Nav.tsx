import { NavLink } from 'react-router-dom'

export function Nav() {
  return (
    <nav className="app-nav" aria-label="Main">
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/faq">FAQ</NavLink>
    </nav>
  )
}
