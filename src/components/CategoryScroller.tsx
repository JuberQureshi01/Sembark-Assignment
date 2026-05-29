import type { Category } from "../types";

interface Props {
  categories: Category[];
  selectedCategories: number[];
  onSelect: (id: number) => void;
  onReset: () => void;
}

export const CategoryScroller = ({
  categories,
  selectedCategories,
  onSelect,
  onReset,
}: Props) => {
  return (
    <div className="relative overflow-hidden py-4">
      <div className="marquee flex gap-5">
        <button
          onClick={onReset}
          className={`
            flex
            min-w-[120px]
            items-center
            gap-3
            rounded-2xl
            border
            px-4
            py-3
            transition-all
            duration-300

            ${
              selectedCategories.length === 0
                ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                : "border-slate-200 bg-white hover:-translate-y-1 hover:shadow-md"
            }
          `}
        >
          <span className="font-medium">All</span>
        </button>

        {[...categories, ...categories].map((category, index) => {
          const active = selectedCategories.includes(category.id);

          return (
            <button
              key={`${category.id}-${index}`}
              onClick={() => onSelect(category.id)}
              className={`
                  flex
                  min-w-[180px]
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  p-3
                  transition-all
                  duration-300

                  ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white shadow-xl scale-105"
                      : "border-slate-200 bg-white hover:-translate-y-1 hover:shadow-md"
                  }
                `}
            >
              <img
                src={category.image}
                alt={category.name}
                className="
                    h-12
                    w-12
                    rounded-xl
                    object-cover
                  "
              />

              <span className="font-medium whitespace-nowrap">
                {category.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
