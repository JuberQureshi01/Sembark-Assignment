import React from "react";

interface heroProps {
  products: number;
  categories: number;
}

function Hero({ products, categories }: heroProps) {
  return (
    <>
      <section className="relative mb-12 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-8 lg:p-12">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-slate-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-slate-300/20 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
            Premium Collection
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Discover Products
            <span className="block bg-gradient-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">
              You'll Actually Love
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Explore trending products across multiple categories, carefully
            curated to deliver quality, style, and value.
          </p>

          <div className="mt-8 flex flex-wrap gap-6">
            <div>
              <h3 className="text-3xl font-bold text-slate-900">
                {products}+
              </h3>
              <p className="text-sm text-slate-500">Products Available</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900">
                {categories}+
              </h3>
              <p className="text-sm text-slate-500">Categories</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900">100%</h3>
              <p className="text-sm text-slate-500">Secure Shopping</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
