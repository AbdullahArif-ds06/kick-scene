import SmartImage from '../ui/SmartImage.jsx'
import { formatPKR } from '../../data/products.js'
import './ProductCard.css'

/** One sneaker card. All the info comes from src/data/products.js */
export default function ProductCard({ product, onView }) {
  const { name, brand, size, condition, price, image, tag } = product
  return (
    <article className="pcard">
      <div className="pcard__media">
        <SmartImage src={image} alt={`${brand} ${name}`} />
        {tag && <span className="pcard__tag">{tag}</span>}
        <span className="pcard__cond" title="Condition out of 10">{condition}<small>/10</small></span>
      </div>

      <div className="pcard__body">
        <p className="pcard__brand">{brand}</p>
        <h3 className="pcard__name">{name}</h3>

        <div className="pcard__meta">
          <span className="pcard__size">{size}</span>
          <span className="pcard__bar" aria-label={`Condition ${condition} out of 10`}>
            <span style={{ width: `${condition * 10}%` }} />
          </span>
        </div>

        <div className="pcard__foot">
          <span className="pcard__price display">{formatPKR(price)}</span>
          <button className="pcard__btn" onClick={() => onView(product)}>
            View Details
          </button>
        </div>
      </div>
    </article>
  )
}
