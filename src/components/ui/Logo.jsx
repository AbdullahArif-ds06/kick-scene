import './Logo.css'

/**
 * Text-based KICK SCENE wordmark.
 * <Logo />            → standard
 * <Logo size="lg" />  → bigger (footer)
 */
export default function Logo({ size = 'md', className = '' }) {
  return (
    <span className={`logo logo--${size} ${className}`} aria-label="KICK SCENE">
      <span className="logo__kick">KICK</span>
      <span className="logo__slash" aria-hidden="true" />
      <span className="logo__scene">SCENE</span>
    </span>
  )
}
