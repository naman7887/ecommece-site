import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice, discountedPrice, truncate } from '../../utils/helpers'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart()
  const inCart = cartItems.some((i) => i.id === product.id)

  const finalPrice = discountedPrice(product.price, product.discountPercentage)

  return (
    <div className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imgWrap}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && (
          <span className={styles.badge}>-{Math.round(product.discountPercentage)}%</span>
        )}
      </Link>

      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className={styles.title}>{truncate(product.title, 42)}</h3>
        </Link>

        <div className={styles.rating}>
          <span className={styles.star}>★</span>
          <span>{product.rating?.toFixed(1)}</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(finalPrice)}</span>
          {product.discountPercentage > 0 && (
            <span className={styles.original}>{formatPrice(product.price)}</span>
          )}
        </div>

        <button
          className={`${styles.addBtn} ${inCart ? styles.inCart : ''}`}
          onClick={() => addToCart({ ...product, price: finalPrice })}
        >
          {inCart ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard