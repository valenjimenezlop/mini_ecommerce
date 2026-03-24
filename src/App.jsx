import { } from 'react'

function App() {

  return (
    <main className="main-container">
      <h1>Mini Ecommerce</h1>
      <section className="filters">
      <input type="text" placeholder='Search Products ' className='search-input' />
        <select className="selected-filters">
          <option>All Categories</option>
          <option>Beaty</option>
          <option>Fragances</option>
          <option>Furniture</option>
          <option>Groceries</option>
        </select>
        <label>
          <input type="checkbox" /> Solo con descuento
        </label>
      </section>
      <section className="product-list">
        <article className="card">
          <img src="https://dummyjson.com/file/product-images/1.png" alt="Producto" />
          <h3>Iphone 11</h3>
          <p><b>Precio: </b>$549</p>
          <p><b>Descuento: </b> 10% </p>
          <p><b>Rating</b> ⭐⭐⭐⭐ </p>
        </article>
      </section>
    </main>
  )
}

export default App
