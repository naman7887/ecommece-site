import { useState, useEffect, useMemo } from 'react'
import { fetchProducts } from '../services/api'
import ProductCard from '../components/common/ProductCard'
import Loader from '../components/common/Loader'
import styles from './ProductListing.module.css'

function ProductListing() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const [search, setSearch]         = useState('')
  const [category, setCategory]     = useState('all')
  const [sort, setSort]             = useState('default')

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.category))]
    return ['all', ...cats.sort()]
  }, [products])

  const filtered = useMemo(() => {
    let list = [...products]

    if (search.trim())
      list = list.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )

    if (category !== 'all')
      list = list.filter((p) => p.category === category)

    if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating)
    if (sort === 'name')       list.sort((a, b) => a.title.localeCompare(b.title))

    return list
  }, [products, search, category, sort])

  if (loading) return <Loader fullPage />
  if (error)   return <div className={styles.error}>⚠ {error}</div>

  return (
    <div className={styles.page}>
      <div className="container">

        {/* ── Toolbar ── */}
        <div className={styles.toolbar}>
          <input
            type="search"
            className={styles.search}
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All Categories' : c}
              </option>
            ))}
          </select>

          <select
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name: A → Z</option>
          </select>
        </div>

        {/* ── Result count ── */}
        <p className={styles.count}>
          Showing <strong>{filtered.length}</strong> products
          {category !== 'all' && <> in <em>{category}</em></>}
        </p>

        {/* ── Grid ── */}
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <p>No products found. Try a different search or category.</p>
            <button
              className={styles.resetBtn}
              onClick={() => { setSearch(''); setCategory('all'); setSort('default') }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default ProductListing