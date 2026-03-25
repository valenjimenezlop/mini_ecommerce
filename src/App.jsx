import { useEffect, useState } from 'react'
import { ProductCard } from './Components/ProductCard.jsx'
import { SearchBar } from './Components/SearchBar.jsx'
import { CategoryFilter } from './Components/CategoryFilter.jsx'

function App() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [categorySelected, setCategorySelected] = useState('All Categories')
  const [discountOnly, setDiscountOnly] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    setLoading(true)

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

  const filteredProducts = products.filter(product => {

    // filtro por categoría
    const matchCategory = categorySelected === 'All Categories' || product.category === categorySelected

    // filtro por descuento
    const matchDiscount = !discountOnly || product.discountPercentage > 0

    // filtro por búsqueda
    const matchSearch = product.title.toLowerCase().includes(search.toLowerCase())

    return matchCategory && matchDiscount && matchSearch
  })

  return (
    <main className="main-container">
      <h1>Mini Ecommerce</h1>
      <section className="filters" >
        <SearchBar search={search} setSearch={setSearch} className='serch-input'/>
        <CategoryFilter
          categories={UniqueCategories}
          categorySelected={categorySelected}
          setCategorySelected={setCategorySelected}
        />
        <label>
          <input type="checkbox" checked={discountOnly} onChange={(e) => setDiscountOnly(e.target.checked)} /> Only with Discount
        </label>
      </section>
      <section className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No se encontraron productos</p>
        )}
      </section>
    </main>
  )
}

export default App
