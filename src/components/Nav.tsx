import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return isActive ? `${styles.link} ${styles.linkActive}` : styles.link
}

export function Nav() {
  return (
    <nav className={styles.nav} aria-label="Main">
      <NavLink to="/" end className={navLinkClass}>
        Home
      </NavLink>
      <NavLink to="/faq" className={navLinkClass}>
        FAQ
      </NavLink>
    </nav>
  )
}
