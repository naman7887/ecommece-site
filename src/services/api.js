const BASE = 'https://dummyjson.com'

export async function fetchProducts() {
  const res = await fetch(`${BASE}/products?limit=194`)
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()          // { products: [...], total, skip, limit }
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`)
  if (!res.ok) throw new Error('Product not found')
  return res.json()
}