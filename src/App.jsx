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
  const [sortOption, setSortOption] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)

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

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price
    if (sortOption === 'price-desc') return b.price - a.price
    if (sortOption === 'rating') return b.rating - a.rating
    return 0
  })

  return (
    <main className="main-container">
      <h1>Mini Ecommerce</h1>
      <section className="filters" >
        <SearchBar search={search} setSearch={setSearch} className='serch-input' />
        <CategoryFilter
          categories={UniqueCategories}
          categorySelected={categorySelected}
          setCategorySelected={setCategorySelected}
        />
        <label>
          <input type="checkbox" checked={discountOnly} onChange={(e) => setDiscountOnly(e.target.checked)} /> Only with Discount
        </label>
        <select onChange={(e) => setSortOption(e.target.value)}>
          <option value=""> Default </option>
          <option value="price-asc">Price, Ascending </option>
          <option value="price-desc">Price, Descending </option>
          <option value="rating"> BesRating</option>
        </select>
      </section>
      <section className="product-list">
        {sortedProducts.length > 0 ? (
          sortedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))
        ) : (
          <p>No se encontraron productos</p>
        )}
      </section>
      {selectedProduct && (
        <div className="modal" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedProduct.title}</h2>
            <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
            <p>{selectedProduct.description}</p>
            <p><strong>${selectedProduct.price}</strong></p>

            <button onClick={() => setSelectedProduct(null)}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
