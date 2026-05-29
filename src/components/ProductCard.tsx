import { Link } from "react-router-dom";
import { ArrowRight, ShoppingCart, Heart, Star } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const imageIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const images = product.images || [];
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    if (isImageHovered && hasMultipleImages) {
      imageIntervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 1500);
    } else {
      if (imageIntervalRef.current) {
        clearInterval(imageIntervalRef.current);
      }
    }

    return () => {
      if (imageIntervalRef.current) {
        clearInterval(imageIntervalRef.current);
      }
    };
  }, [isImageHovered, images.length, hasMultipleImages]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultipleImages) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left - next image
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      } else {
        // Swipe right - previous image
        setCurrentImageIndex(
          (prev) => (prev - 1 + images.length) % images.length,
        );
      }
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  // Shortened description (30-40 chars max)
  const shortDescription =
    product.description.length > 60
      ? `${product.description.substring(0, 60)}...`
      : product.description;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative h-64 w-full overflow-hidden md:h-72"
          >
            <img
              src={images[currentImageIndex] || images[0]}
              alt={`${product.title} - ${currentImageIndex + 1}`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute left-3 top-3 z-10">
          <motion.span
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-700 backdrop-blur-sm md:px-3 md:py-1.5"
          >
            {product.category?.name}
          </motion.span>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2 backdrop-blur-sm transition-all hover:bg-white md:p-2.5"
        >
          <Heart
            size={18}
            className={`transition-all duration-300 ${
              isLiked
                ? "fill-red-500 text-red-500"
                : "text-slate-600 group-hover:text-red-500"
            }`}
          />
        </motion.button>

        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentImageIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentImageIndex === idx
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}

        {hasMultipleImages && (
          <div className="absolute right-3 bottom-3 z-10 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
            {currentImageIndex + 1}/{images.length}
          </div>
        )}

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 gap-2"
            >
              <Link
                to={`/product/${product.id}/details`}
                state={{ product }}
                data-testid="product-detail-link"
                className="rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-slate-900 backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg md:px-5 md:py-2.5 md:text-sm"
              >
                Quick View
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="p-4 md:p-5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-slate-700">4.5</span>
            </div>
            <span className="text-xs text-slate-400">(100)</span>
          </div>
        </div>

        <h3 className="line-clamp-1 text-base font-semibold text-slate-900 md:text-lg">
          {product.title}
        </h3>

        <p className="mt-1 line-clamp-2 text-xs text-slate-500 md:text-sm">
          {shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Price</p>
            <div className="flex items-baseline gap-2">
              <p className="text-xl font-bold text-slate-900 md:text-2xl">
                ₹{product.price.toLocaleString()}
              </p>
              {product.price > 100 && (
                <p className="text-sm text-slate-400 line-through">
                  ₹{(product.price * 1.3).toFixed(0)}
                </p>
              )}
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 px-3 py-2 text-xs font-medium text-white transition-all hover:shadow-lg md:gap-2 md:px-4 md:py-2.5 md:text-sm"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Add</span>
          </motion.button>
        </div>

        <Link
          to={`/product/${product.id}/details`}
          state={{ product }}
          className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-all hover:bg-slate-100 md:hidden"
        >
          View Details
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300 group-hover:border-slate-200" />{" "}
    </motion.article>
  );
};
