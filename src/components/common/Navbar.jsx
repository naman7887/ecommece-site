import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import styles from './Navbar.module.css'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} container`}>
        <Link to="/products" className={styles.logo}>
          Shop<span>Lane</span>
        </Link>

        <ul className={styles.links}>
          <li>
            <NavLink
              to="/products"
              className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
            >
              Products
            </NavLink>
          </li>
        </ul>

        <Link to="/cart" className={styles.cartBtn} aria-label="Cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9"  cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </Link>
      </nav>
    </header>
  )
}

export default Navbar