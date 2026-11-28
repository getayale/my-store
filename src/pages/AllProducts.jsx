import products from "../data/products";
import { Link } from "react-router";

function AllProducts() {
  return (
    <div>
      <h2>All Products</h2>

      <div>
       {products.map((product) => (
  <div key={product.id}>
    <Link to={`/products/${product.id}`}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
    </Link>

    <p>{product.category}</p>
    <p>{product.price} ETB</p>
  </div>
))}
      </div>
    </div>
  );
}

export default AllProducts;