import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";

interface ProductFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  priceMin: string;
  setPriceMin: (value: string) => void;
  priceMax: string;
  setPriceMax: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
  onReset: () => void;
}

export const ProductFilters = ({
  search,
  setSearch,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  sortBy,
  setSortBy,
  onReset,
}: ProductFiltersProps) => {
  return (
    <section className="mb-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <SlidersHorizontal size={20} />
        <h2 className="text-lg font-semibold">Filters</h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {/* Search */}

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-slate-200
              py-3
              pl-11
              pr-4
              outline-none
              transition
              focus:border-slate-900
            "
          />
        </div>

        {/* Min Price */}

        <input
          type="number"
          placeholder="Min Price"
          value={priceMin}
          onChange={(e) => setPriceMin(e.target.value)}
          className="
            rounded-xl
            border
            border-slate-200
            px-4
            py-3
            outline-none
            focus:border-slate-900
          "
        />

        {/* Max Price */}

        <input
          type="number"
          placeholder="Max Price"
          value={priceMax}
          onChange={(e) => setPriceMax(e.target.value)}
          className="
            rounded-xl
            border
            border-slate-200
            px-4
            py-3
            outline-none
            focus:border-slate-900
          "
        />

        {/* Sort */}

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="
            rounded-xl
            border
            border-slate-200
            px-4
            py-3
            outline-none
            focus:border-slate-900
          "
        >
          <option value="">Sort By</option>

          <option value="low-high">Price: Low to High</option>

          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          onClick={onReset}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-slate-200
            px-4
            py-2
            text-sm
            font-medium
            transition
            hover:bg-slate-100
          "
        >
          <RotateCcw size={16} />
          Reset Filters
        </button>
      </div>
    </section>
  );
};
