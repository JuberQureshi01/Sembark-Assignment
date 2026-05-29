import { Routes, Route } from "react-router-dom";

import { Home } from "../pages/Home";
import { ProductDetail } from "../pages/ProductDetails";
import NotFound from "../components/ui/NotFound";
import  Cart  from "../pages/Cart";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/product/:id/details" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
