import { useCart } from "../hooks/useCart";
import { CartEmpty } from "../components/cart/CartEmpty";
import { CartHero } from "../components/cart/CartHero";
import { CartItemCard } from "../components/cart/CartItemCard";
import { CartSummary } from "../components/cart/CartSummary";
import { observer } from "mobx-react-lite";

const Cart = observer(() => {
  const cartStore = useCart();

  if (cartStore.items.length === 0) {
    return <CartEmpty />;
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-28">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <CartHero totalItems={cartStore.totalItems} />

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            {cartStore.items.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onRemove={(id) => cartStore.removeFromCart(id)}
              />
            ))}
          </div>

          <CartSummary
            totalItems={cartStore.totalItems}
            totalValue={cartStore.totalValue}
            productsCount={cartStore.items.length}
          />
        </div>
      </div>
    </main>
  );
});

export default Cart;
