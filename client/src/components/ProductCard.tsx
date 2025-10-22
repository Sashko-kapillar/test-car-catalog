import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import { formatPrice } from "../utils/formatPrice";

export const ProductCard = ({ product }: { product: Product }) => (
  <Link
    to={`/product/${product.id}`}
    className="block rounded-xl border hover:shadow-lg transition"
  >
    <img
      src={product.imageUrl}
      alt={product.name}
      className="w-full h-48 object-cover rounded-t-xl"
    />
    <div className="p-4">
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.brand}</p>
      <p className="text-blue-600 font-bold mt-2">
        {formatPrice(product.price)} ₴
      </p>
    </div>
  </Link>
);
