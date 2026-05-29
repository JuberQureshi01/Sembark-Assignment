import { ShoppingCart, Check, Star } from "lucide-react";
import { ProductHighlights } from "./ProductHighlights";
import { ProductCartSummary } from "./ProductCartSummary";

import type { Product } from "../../types";

interface ProductInfoProps {
  product: Product;
  added: boolean;
  onAddToCart: () => void;
  totalItems: number;
  totalValue: number;
}

export const ProductInfo = ({
  product,
  added,
  onAddToCart,
  totalItems,
  totalValue,
}: ProductInfoProps) => {
  const originalPrice = Math.round(product.price * 1.4);

  const discount = Math.round(
    ((originalPrice - product.price) / originalPrice) * 100,
  );

  return (
    <div className="flex flex-col">
      <div className="mb-5 flex items-center gap-3">
        <img
          src={product.category.image}
          alt={product.category.name}
          className="
            h-10
            w-10
            rounded-full
            object-cover
          "
        />

        <span
          className="
            rounded-full
            bg-slate-100
            px-4
            py-2
            text-sm
            font-medium
            text-slate-700
          "
        >
          {product.category.name}
        </span>
      </div>

      <h1 className="text-4xl font-bold leading-tight text-slate-900">
        {product.title}
      </h1>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex text-yellow-500">
          <Star size={18} fill="currentColor" />
          <Star size={18} fill="currentColor" />
          <Star size={18} fill="currentColor" />
          <Star size={18} fill="currentColor" />
          <Star size={18} fill="currentColor" />
        </div>

        <span className="text-sm text-slate-500">4.8 (245 Reviews)</span>
      </div>

      <p className="mt-6 leading-8 text-slate-600">{product.description}</p>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-5xl font-bold text-slate-900">
            ₹{product.price}
          </h2>

          <span className="text-2xl text-slate-400 line-through">
            ₹{originalPrice}
          </span>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            {discount}% OFF
          </span>
        </div>

        <p className="mt-2 text-sm text-green-600">Inclusive of all taxes</p>
      </div>

      <ProductHighlights />

      <button
        onClick={onAddToCart}
        className={`
          mt-10
          flex
          w-full
          items-center
          justify-center
          gap-3
          rounded-2xl
          px-6
          py-4
          font-semibold
          transition-all
          duration-300

          ${
            added
              ? "bg-green-600 text-white"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }
        `}
      >
        {added ? (
          <>
            <Check size={20} />
            Added To Cart
          </>
        ) : (
          <>
            <ShoppingCart size={20} />
            Add To Cart
          </>
        )}
      </button>

      <ProductCartSummary totalItems={totalItems} totalValue={totalValue} />
    </div>
  );
};
