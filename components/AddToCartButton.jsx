"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/cartSlice";

export default function AddToCartButton({ product, className = "" }) {
  const dispatch = useDispatch();
  const [justAdded, setJustAdded] = useState(false);

  const qtyInCart = useSelector(
    (state) =>
      state.cart.items.find((item) => item.id === product.id)?.qty ?? 0
  );

  function handleAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      })
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 ${className}`}
    >
      {justAdded
        ? "Added to Cart!"
        : qtyInCart > 0
          ? `Add to Cart (${qtyInCart})`
          : "Add to Cart"}
    </button>
  );
}
