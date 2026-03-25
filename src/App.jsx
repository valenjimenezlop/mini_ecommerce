import { useEffect, useState } from 'react'
import { ProductCard } from './Components/ProductCard.jsx'

function App() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [categorySelected, setCategorySelected] = useState('All Categories')
  const [descoutnOnly, setDescountOnly] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p>Cargando productos...</p>
  }
  if (error) {
    return <p>{error}</p>
  }

  const UniqueCategories = ['All Categories', ...new Set(products.map(p => p.category))]

  return (
    <main className="main-container">
      <h1>Mini Ecommerce</h1>
      <section className="filters" >
        <input type="text" placeholder='Search Products ' className='search-input' value={search} onChange={(e) => setSearch(e.target.value)} />
        <select
          value={categorySelected}
          onChange={(e) => setCategorySelected(e.target.value)}
        >
          {UniqueCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <label>
          <input type="checkbox" checked={descoutnOnly} onChange={(e) => setDescountOnly(e.target.checked)} /> Solo con descuento
        </label>
      </section>
      <section className="product-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  )
}

export default App
