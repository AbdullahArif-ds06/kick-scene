import { Link } from 'react-router-dom'
import { ArrowIcon } from './Icons.jsx'
import './Button.css'

/**
 * One button for the whole site.
 *  variant: 'primary' (orange) | 'dark' | 'outline' | 'outline-light' | 'ghost'
 *  size:    'md' | 'sm' | 'lg'
 *  to       → internal link (uses React Router)
 *  href     → external link (opens new tab)
 *  onClick  → normal button
 */
export default function Button({
  children, to, href, onClick, variant = 'primary', size = 'md', arrow = true, className = '', ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${className}`
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && <ArrowIcon className="btn__arrow" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>{inner}</a>
  return <button type="button" onClick={onClick} className={cls} {...rest}>{inner}</button>
}
