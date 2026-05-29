import { ShieldCheck, Truck, Check, Star } from "lucide-react";

export const ProductHighlights = () => {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <ShieldCheck size={20} className="text-green-600" />

        <span className="text-sm font-medium">Secure Checkout</span>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <Truck size={20} className="text-blue-600" />

        <span className="text-sm font-medium">Fast Delivery</span>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <Check size={20} className="text-purple-600" />

        <span className="text-sm font-medium">Premium Quality</span>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <Star size={20} className="text-yellow-500" />

        <span className="text-sm font-medium">Top Rated Product</span>
      </div>
    </div>
  );
};
