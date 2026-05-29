import { Trash2 } from "lucide-react";
import type { CartItem } from "../../types";

interface CartItemCardProps {
  item: CartItem;
  onRemove: (id: number) => void;
}

export const CartItemCard = ({ item, onRemove }: CartItemCardProps) => {
  const originalPrice = Math.round(item.price * 1.4);

  const discountPercentage = Math.round(
    ((originalPrice - item.price) / originalPrice) * 100,
  );

  return (
    <article
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:shadow-lg
      "
    >
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="relative">
          <img
            src={item.images?.[0]}
            alt={item.title}
            className="
              h-36
              w-full
              rounded-2xl
              object-cover
              sm:w-36
            "
          />

          <span
            className="
              absolute
              left-3
              top-3
              rounded-full
              bg-white/90
              px-3
              py-1
              text-xs
              font-medium
              backdrop-blur
            "
          >
            {item.category.name}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                  {discountPercentage}% OFF
                </span>

                <span className="text-xs text-slate-500">Best Seller</span>
              </div>

              <button
                onClick={() => onRemove(item.id)}
                className="
      flex
      items-center
      justify-center
      rounded-xl
      p-2
      text-red-500
      transition
      hover:bg-red-50
    "
              >
                <Trash2 size={18} />
              </button>
            </div>

            <h2 className="text-xl font-bold text-slate-900">{item.title}</h2>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-slate-500">Quantity</p>

              <div className="mt-2 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 font-bold">
                {item.quantity}
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-500">Price</p>

              <p className="mt-2 text-lg font-semibold">₹{item.price}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Total</p>

              <p className="mt-2 text-xl font-bold text-slate-900">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
