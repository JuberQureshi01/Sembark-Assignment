import { observer } from "mobx-react-lite";
import { ShoppingCart, Wallet } from "lucide-react";
import { useCart } from "../../hooks/useCart";

export const Footer = observer(() => {
  const cartStore = useCart();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-2">
            <ShoppingCart size={20} className="text-blue-600" />
          </div>

          <div>
            <p className="text-xs text-slate-500">Total Items</p>

            <p className="font-semibold text-slate-900">
              {cartStore.totalItems}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div>
            <p className="text-right text-xs text-slate-500">Cart Value</p>

            <p className="text-lg font-bold text-slate-900 transition-all duration-300">
              ₹{cartStore.totalValue.toFixed(2)}
            </p>
          </div>

          <div className="rounded-xl bg-emerald-100 p-2">
            <Wallet size={20} className="text-emerald-600" />
          </div>
        </div>
      </div>
    </footer>
  );
});
