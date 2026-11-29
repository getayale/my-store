import { useParams, useNavigate } from "react-router";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { dispatch } = useContext(CartContext);

  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (product) => product.id === Number(productId)
  );

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  function handleAddToCart() {
    dispatch({
      type: "ADD_TO_CART",
      product: product,
    });

    navigate("/cart");
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>Category: {product.category}</p>
      <p>Price: {product.price} ETB</p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;