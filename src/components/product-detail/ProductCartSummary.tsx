interface ProductCartSummaryProps {
  totalItems: number;
  totalValue: number;
}

export const ProductCartSummary = ({
  totalItems,
  totalValue,
}: ProductCartSummaryProps) => {
  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">Cart Summary</h3>

      <div className="mt-4 flex justify-between">
        <span className="text-slate-600">Total Items</span>

        <span className="font-semibold">{totalItems}</span>
      </div>

      <div className="mt-3 flex justify-between">
        <span className="text-slate-600">Total Value</span>

        <span className="font-semibold">₹{totalValue.toFixed(2)}</span>
      </div>
    </div>
  );
};
