"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

export default function CartBadge() {
  const totalCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <Link
      href="/cart"
      className="inline-flex items-center gap-2 rounded border bg-white px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100"
    >
      <span>Cart</span>
      <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
        {totalCount}
      </span>
    </Link>
  );
}
