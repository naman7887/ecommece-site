import { createContext, useReducer, useEffect } from 'react'

export const CartContext = createContext(null)

const initial = {
  items: JSON.parse(localStorage.getItem('sl_cart') || '[]'),
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find((i) => i.id === action.payload.id)
      return {
        ...state,
        items: exists
          ? state.items.map((i) =>
              i.id === action.payload.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [...state.items, { ...action.payload, quantity: 1 }],
      }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) }
    case 'UPDATE_QTY':
      return {
        ...state,
        items:
          action.payload.qty < 1
            ? state.items.filter((i) => i.id !== action.payload.id)
            : state.items.map((i) =>
                i.id === action.payload.id
                  ? { ...i, quantity: action.payload.qty }
                  : i
              ),
      }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    localStorage.setItem('sl_cart', JSON.stringify(state.items))
  }, [state.items])

  const addToCart    = (p)        => dispatch({ type: 'ADD',        payload: p })
  const removeFromCart = (id)     => dispatch({ type: 'REMOVE',     payload: id })
  const updateQty    = (id, qty)  => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })
  const clearCart    = ()         => dispatch({ type: 'CLEAR' })

  const cartCount = state.items.reduce((s, i) => s + i.quantity, 0)
  const cartTotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cartItems: state.items, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}