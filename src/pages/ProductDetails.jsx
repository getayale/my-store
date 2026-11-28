
import { useParams, useNavigate } from "react-router";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { cartItems, setCartItems } = useContext(CartContext);

  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (product) => product.id === Number(productId)
  );

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  function handleAddToCart() {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      const updatedCart = cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );

      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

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
