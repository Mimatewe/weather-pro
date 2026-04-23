import styles from './Button.module.css'

export default function Button({ 
  children, 
  variant = 'default', 
  type = 'button',
  disabled = false,
  onClick,
  ...props 
}) {
  const className = `${styles.button} ${variant === 'primary' ? styles.primary : ''}`
  
  return (
    <button 
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}
