import { useEffect, useState } from "react";

function useStoreData() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
  Promise.all([
    fetch("https://fakestoreapi.com/products"),
    fetch("https://fakestoreapi.com/products/categories"),
  ])
    .then(([productsResponse, categoriesResponse]) => {
      if (!productsResponse.ok || !categoriesResponse.ok) {
        throw new Error("Failed to fetch store data");
      }

      return Promise.all([
        productsResponse.json(),
        categoriesResponse.json(),
      ]);
    })
    .then(([productsData, categoriesData]) => {
      setProducts(productsData);
      setCategories(categoriesData);
    })
    .catch((error) => setError(error.message))
    .finally(() => setLoading(false));
}, []);


return { products, categories, loading, error };
}

export default useStoreData;