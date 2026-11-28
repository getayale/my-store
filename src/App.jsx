
import { CartProvider } from "./context/CartContext";

function App({ children }) {
  return (
    <CartProvider>
      {children}
    </CartProvider>
  );
}

export default App;
