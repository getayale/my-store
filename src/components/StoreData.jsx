import useStoreData from "../hooks/useStoreData";

function StoreData() {
  const { products, categories, loading, error } = useStoreData();

  if (loading) {
    return <p>Loading store data...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Store Categories</h2>

      {categories.map((category) => (
        <p key={category}>{category}</p>
      ))}

      <h2>Store Products</h2>

      {products.map((product) => (
        <p key={product.id}>{product.title}</p>
      ))}
    </div>
  );
}

export default StoreData;