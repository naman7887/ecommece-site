import { Routes, Route, Navigate } from 'react-router-dom'
import ProductListing from '../pages/ProductListing'
import ProductDetail from '../pages/ProductDetail'
import Cart from '../pages/Cart'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductListing />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  )
}

export default AppRoutes