import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/helpers'
import Button from '../components/common/Button'
import styles from './Cart.module.css'

function Cart() {
  const { cartItems, removeFromCart, updateQty, clearCart, cartTotal } = useCart()
  const navigate = useNavigate()

  const TAX_RATE     = 0.08
  const SHIPPING     = cartItems.length > 0 ? 9.99 : 0
  const subtotal     = cartTotal
  const tax          = subtotal * TAX_RATE
  const total        = subtotal + tax + SHIPPING

  if (cartItems.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Button onClick={() => navigate('/products')} size="lg">
          Browse Products
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={`${styles.inner} container`}>
        <h1 className={styles.heading}>Shopping Cart</h1>

        <div className={styles.layout}>

          {/* ── Cart Items ── */}
          <div className={styles.itemsCol}>
            <div className={styles.itemsHeader}>
              <span>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</span>
              <button className={styles.clearBtn} onClick={clearCart}>
                Clear all
              </button>
            </div>

            <ul className={styles.itemList}>
              {cartItems.map((item) => (
                <li key={item.id} className={styles.item}>
                  <div className={styles.itemImg}>
                    <img src={item.thumbnail} alt={item.title} />
                  </div>

                  <div className={styles.itemInfo}>
                    <p className={styles.itemCategory}>{item.category}</p>
                    <p className={styles.itemTitle}>{item.title}</p>
                    <p className={styles.itemPrice}>{formatPrice(item.price)}</p>
                  </div>

                  <div className={styles.itemControls}>
                    <div className={styles.qtyRow}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        aria-label="Decrease"
                      >−</button>
                      <span className={styles.qty}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        aria-label="Increase"
                      >+</button>
                    </div>
                    <p className={styles.lineTotal}>
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <button className={styles.contShopping} onClick={() => navigate('/products')}>
              ← Continue Shopping
            </button>
          </div>

          {/* ── Bill Summary ── */}
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Bill Summary</h2>

            <ul className={styles.summaryLines}>
              <li>
                <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </li>
              <li>
                <span>Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </li>
              <li>
                <span>Shipping</span>
                <span>{formatPrice(SHIPPING)}</span>
              </li>
            </ul>

            <div className={styles.divider} />

            <div className={styles.totalRow}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className={styles.savings}>
              You're saving{' '}
              <strong>
                {formatPrice(
                  cartItems.reduce(
                    (s, i) => s + (i.price / (1 - (i.discountPercentage || 0) / 100) - i.price) * i.quantity,
                    0
                  )
                )}
              </strong>{' '}
              on this order!
            </div>

            <Button fullWidth size="lg" onClick={() => alert('Order placed! 🎉')}>
              Place Order
            </Button>

            <div className={styles.secured}>
              🔒 Secure &amp; encrypted checkout
            </div>
          </aside>

        </div>
      </div>
    </div>
  )
}

export default Cart