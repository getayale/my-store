import { Link, Outlet } from "react-router";

function RootLayout() {
  return (
    <div>
      <header>
        <h1>MyStore</h1>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>


      <footer>&copy;2026 MyStore.All rights reserved.</footer>
    </div>
  );
}

export default RootLayout;