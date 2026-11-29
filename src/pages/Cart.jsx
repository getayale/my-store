
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, dispatch } = useContext(CartContext);

  function handleRemove(productId) {
    dispatch({
      type: "REMOVE_FROM_CART",
      productId: productId,
    });
  }

  function handleIncrease(productId) {
    dispatch({
      type: "INCREASE_QUANTITY",
      productId: productId,
    });
  }

  function handleDecrease(productId) {
    dispatch({
      type: "Decrease_QUANTITY",
      productId: productId,
    });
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
