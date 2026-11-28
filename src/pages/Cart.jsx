
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, setCartItems } = useContext(CartContext);

  function handleRemove(productId) {
    const updatedCart = cartItems.filter(
      (product) => product.id !== productId
    );

    setCartItems(updatedCart);
  }

  function handleIncrease(productId) {
    const updatedCart = cartItems.map((product) =>
      product.id === productId
        ? { ...product, quantity: product.quantity + 1 }
        : product
    );

    setCartItems(updatedCart);
  }

  function handleDecrease(productId) {
    const updatedCart = cartItems
      .map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
      .filter((product) => product.quantity > 0);

    setCartItems(updatedCart);
  }

  const totalPrice = cartItems.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <div>
          {cartItems.map((product) => (
            <div key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Price: {product.price} ETB</p>
              <p>
                Subtotal: {product.price * product.quantity} ETB
              </p>

              <div>
                <button onClick={() => handleDecrease(product.id)}>
                  -
                </button>

                <span>{product.quantity}</span>

                <button onClick={() => handleIncrease(product.id)}>
                  +
                </button>
              </div>

              <button onClick={() => handleRemove(product.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <h2>Total: {totalPrice} ETB</h2>
    </div>
  );
}

export default Cart;
