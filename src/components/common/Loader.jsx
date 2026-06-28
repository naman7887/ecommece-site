import styles from './Loader.module.css'

function Loader({ fullPage = false }) {
  return (
    <div className={fullPage ? styles.fullPage : styles.inline}>
      <span className={styles.spinner} />
    </div>
  )
}

export default Loader