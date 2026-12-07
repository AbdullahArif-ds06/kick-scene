import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import { products } from '../../data/products.js'
import { whatsappLink } from '../../config/site.js'
import './FeaturedKicks.css'

export default function FeaturedKicks() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section featured" id="collection">
      <div className="container">
        <div className="featured__head">
          <SectionHeading
            eyebrow="The drop"
            title={<>Fresh kicks.<br /><span className="accent">Unique finds.</span></>}
            subtitle="Explore our handpicked collection of thrifted sneakers."
          />
          <Reveal className="featured__headcta">
            <Button href={whatsappLink('Hi KICK SCENE! Can you share your full sneaker collection?')} variant="outline">
              Ask for full stock
            </Button>
          </Reveal>
        </div>

        <div className="featured__grid">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 110}>
              <ProductCard product={p} onView={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
