import { useState } from "react";
import type { Product } from "../../types";

interface ProductGalleryProps {
  product: Product;
}

export const ProductGallery = ({ product }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <img
          src={product.images[selectedImage]}
          alt={product.title}
          className="
            h-[500px]
            w-full
            object-cover
            transition-all
            duration-500
            hover:scale-105
          "
        />
      </div>

      <div className="flex gap-3 overflow-x-auto">
        {product.images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`
              overflow-hidden
              rounded-xl
              border-2

              ${
                selectedImage === index
                  ? "border-slate-900"
                  : "border-transparent"
              }
            `}
          >
            <img src={image} alt="" className="h-20 w-20 object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
