import { useEffect, useState } from "react";
import { apiGet } from "../services/apiMethod";
import { API_PATHS } from "../services/apiPaths";

import type { Product, Category } from "../types";

import { ProductCard } from "../components/ProductCard";
import { CategoryScroller } from "../components/CategoryScroller";
import Hero from "../components/ui/Hero";
import { ProductFilters } from "../components/ProductFilters";
import { useCart } from "../hooks/useCart";

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

  const [loading, setLoading] = useState(false);
  const cartStore = useCart();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await apiGet<Category[]>(API_PATHS.CATEGORIES);

        setCategories(response.slice(0, 5));
      } catch (error) {
        console.error(error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const params: Record<string, string | number> = {
          offset: 0,
          limit: 20,
        };

        if (selectedCategories.length === 1) {
          params.categoryId = selectedCategories[0];
        }

        if (search.trim()) {
          params.title = search;
        }

        if (priceMin) {
          params.price_min = Number(priceMin);
        }

        if (priceMax) {
          params.price_max = Number(priceMax);
        }

        let response = await apiGet<Product[]>(API_PATHS.PRODUCTS, params);

        if (sortBy === "low-high") {
          response = [...response].sort((a, b) => a.price - b.price);
        }

        if (sortBy === "high-low") {
          response = [...response].sort((a, b) => b.price - a.price);
        }

        setProducts(response);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [selectedCategories, search, priceMin, priceMax, sortBy]);

  const handleCategoryToggle = (categoryId: number) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      }

      return [...prev, categoryId];
    });
  };

  return (
    <main className="min-h-screen pb-24">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Hero
          products={products.length || 100}
          categories={categories.length || 20}
        />

        <section className="mb-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Browse Categories
              </h2>

              <p className="text-sm text-slate-500">
                Select a category to discover products.
              </p>
            </div>
          </div>
          <ProductFilters
            search={search}
            setSearch={setSearch}
            priceMin={priceMin}
            setPriceMin={setPriceMin}
            priceMax={priceMax}
            setPriceMax={setPriceMax}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onReset={() => {
              setSearch("");
              setPriceMin("");
              setPriceMax("");
              setSortBy("");
              setSelectedCategories([]);
            }}
          />

          <CategoryScroller
            categories={categories}
            selectedCategories={selectedCategories}
            onSelect={handleCategoryToggle}
            onReset={() => setSelectedCategories([])}
          />
        </section>

        {loading && (
          <div className="flex h-64 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="rounded-3xl border border-slate-200 p-12 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              No Products Found
            </h2>

            <p className="mt-2 text-slate-500">
              Try selecting another category.
            </p>
          </div>
        )}

        {!loading && products.length > 0 && (
          <section
            className="
              grid
              grid-cols-1
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(product) => cartStore.addToCart(product)}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
};
