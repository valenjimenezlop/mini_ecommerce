import { useState} from 'react'

function App() {

  const [products, setProducts] = useState([
    { id: 1, title: 'iPhone 11', price: 549, discountPercentage: 10, rating: 4, thumbnail: 'https://dummyjson.com/file/product-images/1.png' },
    { id: 2, title: 'Samsung Galaxy', price: 800, discountPercentage: 0, rating: 3, thumbnail: 'https://dummyjson.com/file/product-images/2.png' }
  ])
  const [categorySelected, setCategorySelected] = useState('All Categories')
  const [descoutnOnly, setDescountOnly] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <main className="main-container">
      <h1>Mini Ecommerce</h1>
      <section className="filters" >
      <input type="text" placeholder='Search Products ' className='search-input' value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="selected-filters" value={categorySelected} onChange={(e) => setCategorySelected(e.target.value)}>
          <option>All Categories</option>
          <option>Beaty</option>
          <option>Fragances</option>
          <option>Furniture</option>
          <option>Groceries</option>
        </select>
        <label>
          <input type="checkbox" checked={descoutnOnly} onChange={(e) => setDescountOnly(e.target.checked)} /> Solo con descuento
        </label>
      </section>
      <section className="product-list">
        {products.map(product => (
        <article key={product.id} className="card">
          <img src={product.thumbnail} alt={product.title} />
          <h3>{product.title}</h3>
          <p><b>Precio: </b>${product.price}</p>
          <p><b>Descuento: </b> {product.discount}% </p>
          <p><b>Rating</b> ⭐⭐⭐⭐ </p>
        </article>
        ))}
      </section>
    </main>
  )
}

export default App
