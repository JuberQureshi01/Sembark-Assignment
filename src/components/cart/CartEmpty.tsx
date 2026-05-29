import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export const CartEmpty = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-slate-100 p-6">
            <ShoppingBag size={64} className="text-slate-400" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-slate-900">
          Your Cart is Empty
        </h1>

        <p className="mt-4 text-slate-500">
          Looks like you haven't added any products yet. Explore our collection
          and find something amazing.
        </p>

        <Link
          to="/"
          className="
            mt-8
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-slate-900
            px-6
            py-3
            font-medium
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-slate-800
          "
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>
      </div>
    </main>
  );
};
