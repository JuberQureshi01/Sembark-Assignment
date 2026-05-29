import { ShoppingBag, Store } from "lucide-react";
import { observer } from "mobx-react-lite";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

export const Header = observer(() => {
  const cartStore = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 transition-all duration-300"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
            <Store size={20} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              ShopSphere
            </h1>
            <p className="text-xs text-slate-500">Modern Commerce</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className="group relative flex items-center gap-3 rounded-full border border-slate-200  px-4 py-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative">
              <ShoppingBag
                size={20}
                className="text-slate-700 transition-transform duration-300 group-hover:scale-110"
              />

              {cartStore.totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {cartStore.totalItems}
                </span>
              )}
            </div>
          </NavLink>
        </nav>
      </div>
    </header>
  );
});
