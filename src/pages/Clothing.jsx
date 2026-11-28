import products from "../data/products";
import { Link } from "react-router";
function Clothing() {
  const clothing = products.filter(
    (product) => product.category === "Clothing"
  );

  return (
    <div>
      <h2>Clothing</h2>

      {clothing.map((product) => (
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

export default Clothing;