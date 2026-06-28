import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchProductById } from '../services/api'
import { useCart } from '../hooks/useCart'
import { formatPrice, discountedPrice } from '../utils/helpers'
import Loader from '../components/common/Loader'
import Button from '../components/common/Button'
import styles from './ProductDetail.module.css'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, cartItems } = useCart()

  const [product, setProduct]   = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    setLoading(true)
    fetchProductById(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loader fullPage />
  if (error)   return <div className={styles.error}>⚠ {error}</div>
  if (!product) return null

  const finalPrice = discountedPrice(product.price, product.discountPercentage)
  const inCart     = cartItems.some((i) => i.id === product.id)
  const images     = product.images?.length ? product.images : [product.thumbnail]

  const handleAddToCart = () => {
    addToCart({ ...product, price: finalPrice })
  }

  const stars = Math.round(product.rating)

  return (
    <div className={styles.page}>
      <div className={`${styles.inner} container`}>

        {/* Back */}
        <button className={styles.back} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className={styles.grid}>

          {/* ── Images ── */}
          <div className={styles.gallery}>
            <div className={styles.mainImg}>
              <img src={images[activeImg]} alt={product.title} />
              {product.discountPercentage > 0 && (
                <span className={styles.discBadge}>
                  -{Math.round(product.discountPercentage)}% OFF
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className={styles.thumbs}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`${styles.thumb} ${i === activeImg ? styles.thumbActive : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt={`${product.title} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className={styles.info}>
            <p className={styles.category}>{product.category}</p>
            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.brand}>by {product.brand || 'Unknown Brand'}</p>

            {/* Rating */}
            <div className={styles.ratingRow}>
              <span className={styles.stars}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} style={{ color: i < stars ? 'var(--clr-star)' : 'var(--clr-border)' }}>★</span>
                ))}
              </span>
              <span className={styles.ratingVal}>{product.rating?.toFixed(1)}</span>
              <span className={styles.ratingCount}>({product.reviews?.length ?? 0} reviews)</span>
            </div>

            {/* Price */}
            <div className={styles.priceBlock}>
              <span className={styles.finalPrice}>{formatPrice(finalPrice)}</span>
              {product.discountPercentage > 0 && (
                <span className={styles.origPrice}>{formatPrice(product.price)}</span>
              )}
            </div>

            {/* Description */}
            <p className={styles.desc}>{product.description}</p>

            {/* Meta */}
            <ul className={styles.meta}>
              {product.stock !== undefined && (
                <li>
                  <span>Stock</span>
                  <strong style={{ color: product.stock > 0 ? 'var(--clr-success)' : 'var(--clr-accent)' }}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                  </strong>
                </li>
              )}
              {product.sku        && <li><span>SKU</span><strong>{product.sku}</strong></li>}
              {product.weight     && <li><span>Weight</span><strong>{product.weight}g</strong></li>}
              {product.warrantyInformation && <li><span>Warranty</span><strong>{product.warrantyInformation}</strong></li>}
              {product.shippingInformation && <li><span>Shipping</span><strong>{product.shippingInformation}</strong></li>}
              {product.returnPolicy && <li><span>Returns</span><strong>{product.returnPolicy}</strong></li>}
            </ul>

            {/* Actions */}
            <div className={styles.actions}>
              <Button
                size="lg"
                fullWidth
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                variant={inCart ? 'ghost' : 'primary'}
              >
                {inCart ? '✓ Added to Cart' : 'Add to Cart'}
              </Button>
              <Button size="lg" fullWidth variant="outline" onClick={() => navigate('/cart')}>
                View Cart
              </Button>
            </div>
          </div>
        </div>

        {/* ── Reviews ── */}
        {product.reviews?.length > 0 && (
          <section className={styles.reviews}>
            <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
            <div className={styles.reviewGrid}>
              {product.reviews.map((r, i) => (
                <div key={i} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <span className={styles.reviewer}>{r.reviewerName}</span>
                    <span className={styles.reviewStars}>
                      {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                    </span>
                  </div>
                  <p className={styles.reviewComment}>{r.comment}</p>
                  <p className={styles.reviewDate}>
                    {new Date(r.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}

export default ProductDetail