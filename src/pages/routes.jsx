
import { createBrowserRouter } from "react-router";

import RootLayout from "../components/RootLayout";
import Home from "./Home";
import Products from "./Products";
import Cart from "./Cart";
import Electronics from "./Electronics";
import Clothing from "./Clothing";
import AllProducts from "./AllProducts";
import ProductDetails from "./ProductDetails";
import ErrorPage from "./ErrorPage";

const routes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
        children: [
          {
            index: true,
            element: <AllProducts />,
          },
          {
            path: "electronics",
            element: <Electronics />,
          },
          {
            path: "clothing",
            element: <Clothing />,
          },
          {
            path: ":productId",
            element: <ProductDetails />,
          },
        ],
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
];

export default routes;
