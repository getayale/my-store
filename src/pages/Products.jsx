import { Link, Outlet } from "react-router";

function Products() {
  return (
    <div>
      <h1>Our Products</h1>

      <nav>
        <Link to="/products">All Products</Link>
        <Link to="/products/electronics">Electronics</Link>
        <Link to="/products/clothing">Clothing</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default Products;