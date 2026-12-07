import { useState } from 'react'
import { SneakerGlyph } from './Icons.jsx'

/**
 * <img> that lazy-loads, fades in, and shows a branded placeholder
 * if the photo can't load (so the layout never looks broken).
 */
export default function SmartImage({ src, alt, className = '', eager = false, ...rest }) {
  const [state, setState] = useState('loading') // loading | loaded | error

  if (state === 'error' || !src) {
    return (
      <div className={`smart-img smart-img--fallback ${className}`} role="img" aria-label={alt}>
        <SneakerGlyph />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`smart-img ${state === 'loaded' ? 'is-loaded' : ''} ${className}`}
      onLoad={() => setState('loaded')}
      onError={() => setState('error')}
      {...rest}
    />
  )
}
