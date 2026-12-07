import { useEffect } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Button from '../ui/Button.jsx'
import { CloseIcon } from '../ui/Icons.jsx'
import { formatPKR } from '../../data/products.js'
import { whatsappLink } from '../../config/site.js'
import './ProductModal.css'

/** Popup with full pair details + "Order on WhatsApp". */
export default function ProductModal({ product, onClose }) {
  // close on Escape, stop background scrolling
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const { name, brand, size, condition, price, image, notes } = product
  const message = `Hi KICK SCENE! I'm interested in the ${brand} ${name} (${size}) listed at ${formatPKR(price)}. Is it still available?`

  return (
    <div className="pmodal" role="dialog" aria-modal="true" aria-label={`${brand} ${name}`} onClick={onClose}>
      <div className="pmodal__box" onClick={(e) => e.stopPropagation()}>
        <button className="pmodal__close" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        <div className="pmodal__media"><SmartImage src={image} alt={`${brand} ${name}`} eager /></div>
        <div className="pmodal__info">
          <p className="pcard__brand">{brand}</p>
          <h3 className="pmodal__name display">{name}</h3>
          <p className="pmodal__price display">{formatPKR(price)}</p>
          <dl className="pmodal__specs">
            <div><dt>Size</dt><dd>{size}</dd></div>
            <div><dt>Condition</dt><dd>{condition} / 10</dd></div>
            <div><dt>Status</dt><dd>Quality checked</dd></div>
          </dl>
          {notes && <p className="pmodal__notes">{notes}</p>}
          <Button href={whatsappLink(message)} size="lg" className="pmodal__cta">Order on WhatsApp</Button>
          <p className="pmodal__small">One pair only — thrifted stock doesn&rsquo;t restock.</p>
        </div>
      </div>
    </div>
  )
}
