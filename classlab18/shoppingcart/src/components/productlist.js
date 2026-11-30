import '../App.css'
import apple from '../images/apple.png'
import orange from '../images/orange.png'
import grape from '../images/grape.png'

//create a list of products with metadata
const products = [
  {id:1, name:"apple", price:1, was: 2.5, image: apple},
  {id:2, name:"grape", price:3, was: 2.5, image: grape},
  {id:3, name:"orange", price:1.5, was: 2.8, image: orange}
]

const ProductList = () => {
  return (
    <div className="product-section">
      <h2 className="product-title">Products</h2>
      <section className="cardcontainer" aria-label="Product list">
        {products.map((product) => (
          <article key={product.id} className="card">
            <div className="product-image-wrap">
              <img
                className="product-image"
                src={product.image}
                alt={product.name}
              />
            </div>
            <h3 className="productname">{product.name}</h3>
            <p className="product-price">
              <s>${product.was.toFixed(2)}</s>
              <span>${product.price.toFixed(2)}</span>
              <small> / 1 lb</small>
            </p>
            <button className="btn_addcard" type="button">
              Add to Cart
            </button>
          </article>
        ))}
      </section>
    </div>
  )
}

export default ProductList