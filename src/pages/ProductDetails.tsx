import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { Product } from "../types";
import { useCart } from "../hooks/useCart";
import { ProductGallery } from "../components/product-detail/ProductGallery";
import { ProductInfo } from "../components/product-detail/ProductInfo";

export const ProductDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const cartStore = useCart();

  const [added, setAdded] = useState(false);

  const product = location.state?.product as Product;

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-2xl font-bold text-slate-900">Product Not Found</h2>

        <button
          onClick={() => navigate("/")}
          className="
            rounded-xl
            bg-slate-900
            px-5
            py-3
            text-white
            transition
            hover:bg-slate-800
          "
        >
          Back Home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    cartStore.addToCart(product);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 pb-28">
      <div className="mx-auto max-w-7xl px-4 py-8">

        <button
          onClick={() => navigate("/")}
          className="
            mb-8
            flex
            items-center
            gap-2
            text-sm
            font-medium
            text-slate-600
            transition
            hover:text-slate-900
          "
        >
          <ArrowLeft size={18} />
          Back to Products
        </button>

        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery product={product} />

          <ProductInfo
            product={product}
            added={added}
            onAddToCart={handleAddToCart}
            totalItems={cartStore.totalItems}
            totalValue={cartStore.totalValue}
          />
        </div>
      </div>
    </main>
  );
};
