import { createContext, useReducer, useState } from "react";
import cartReducer from "../reducers/cartReducer";

const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems,dispatch]=useReducer(cartReducer,[]);

  return (
    <CartContext.Provider value={{ cartItems, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export { CartContext, CartProvider };