import { Link } from "react-router-dom";
import { ShieldCheck, Truck } from "lucide-react";

interface CartSummaryProps {
  totalItems: number;
  totalValue: number;
  productsCount: number;
}

export const CartSummary = ({
  totalItems,
  totalValue,
  productsCount,
}: CartSummaryProps) => {
  return (
    <aside
      className="
        sticky
        top-24
        h-fit
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >
      <h2 className="text-2xl font-bold text-slate-900">Cart Summary</h2>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <div className="flex justify-between text-sm">
          <span>Free Shipping</span>

          <span>₹{Math.max(0, 1000 - totalValue)} remaining</span>
        </div>

        <div className="mt-3 h-2 rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-green-500 transition-all"
            style={{
              width: `${Math.min((totalValue / 1000) * 100, 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="text-xs text-slate-500">Products</p>

          <p className="text-xl font-bold">{productsCount}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p className="text-xs text-slate-500">Quantity</p>

          <p className="text-xl font-bold">{totalItems}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <ShieldCheck size={18} className="text-green-600" />

          <span className="text-sm">Secure Checkout</span>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <Truck size={18} className="text-blue-600" />

          <span className="text-sm">Fast Delivery</span>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-6">
        <p className="text-sm text-slate-500">Grand Total</p>

        <h3 className="mt-1 text-4xl font-black text-slate-900">
          ₹{totalValue.toFixed(2)}
        </h3>
      </div>

      <Link
        to="/"
        className="
          mt-6
          flex
          w-full
          items-center
          justify-center
          rounded-xl
          bg-slate-900
          px-5
          py-3
          font-medium
          text-white
          transition-all
          duration-300
          hover:bg-slate-800
        "
      >
        Continue Shopping
      </Link>
    </aside>
  );
};
