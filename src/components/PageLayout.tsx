import { NavLink, Outlet } from 'react-router-dom'
import { Nav } from './Nav'
import styles from './PageLayout.module.css'

export function PageLayout() {
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>
          FAQ Helper
        </NavLink>
        <Nav />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
