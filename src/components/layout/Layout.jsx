import Navbar from '../common/Navbar'
import styles from './Layout.module.css'

function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Navbar />
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} ShopLane — Built with React + Vite
      </footer>
    </div>
  )
}

export default Layout