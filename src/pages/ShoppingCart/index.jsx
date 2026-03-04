import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

function ShoppingCart() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://api01.f8team.dev/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data.items); // 👈 đúng chỗ
      });
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-center text-2xl font-bold">Products</h1>

      <div className="grid grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ShoppingCart;
