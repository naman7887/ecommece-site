import styles from './Button.module.css'

function Button({ children, variant = 'primary', size = 'md', fullWidth = false, disabled = false, onClick, type = 'button' }) {
  const cls = [styles.btn, styles[variant], styles[size], fullWidth && styles.fullWidth]
    .filter(Boolean).join(' ')

  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button