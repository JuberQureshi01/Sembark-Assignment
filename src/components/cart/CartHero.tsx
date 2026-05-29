import { Trash2 } from "lucide-react";
import { useCart } from "../../hooks/useCart";

interface CartHeroProps {
  totalItems: number;
}

export const CartHero = ({ totalItems }: CartHeroProps) => {
  const cart = useCart();

  return (
    <div className="mb-10 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-700 p-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold">Shopping Cart</h1>

          <p className="mt-2 text-slate-300">
            Review your selected products before checkout.
          </p>
        </div>

        <div className="flex items-center gap-4">

          <div className="rounded-2xl bg-white/10 px-6 py-4 backdrop-blur">
            <p className="text-sm text-slate-300">Total Items</p>

            <h2 className="text-3xl font-bold">{totalItems}</h2>
          </div>


          <button
            onClick={() => cart.clearCart()}
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              border
              border-red-400/30
              bg-red-500/10
              px-4
              py-3
              text-sm
              font-medium
              text-red-100
              transition-all
              duration-300
              hover:bg-red-500/20
            "
          >
            <Trash2 size={18} />
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};
