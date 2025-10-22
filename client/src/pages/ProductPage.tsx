import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import type { Product } from "../types/product";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      getProductById(id).then((result) => {
        setProduct(result.success ? result.data ?? null : null);
      });
    }
  }, [id]);

  useEffect(() => {
    if (product) document.title = `${product.name} | Каталог автозапчастин`;
  }, [product]);

  if (!product) return <p className="p-6 text-center">Завантаження...</p>;

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="text-blue-600 hover:underline mb-4"
      >
        ← Назад до каталогу
      </button>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full md:w-1/2 rounded-lg object-cover"
        />
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-500 mb-2">{product.brand}</p>
          <p className="text-blue-600 font-semibold text-lg mb-4">
            {product.price} ₴
          </p>
          <p className="mb-6">{product.description}</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:ring-2">
            Додати в кошик
          </button>
        </div>
      </div>
    </main>
  );
}
