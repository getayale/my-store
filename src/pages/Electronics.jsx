import { Link } from "react-router";
import products from "../data/products";

function Electronics() {
  const electronics = products.filter(
    (product) => product.category === "Electronics"
  );

  return (
    <div>
      <h2>Electronics</h2>

      {electronics.map((product) => (
        <div key={product.id}>
          <Link to={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>{product.price} ETB</p>
             
             </Link>
       
        </div>
      ))}
    </div>
  );
}

export default Electronics;