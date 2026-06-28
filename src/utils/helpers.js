export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export const truncate = (text = '', max = 72) =>
  text.length > max ? text.slice(0, max) + '…' : text

export const discountedPrice = (price, discount) =>
  +(price - (price * discount) / 100).toFixed(2)