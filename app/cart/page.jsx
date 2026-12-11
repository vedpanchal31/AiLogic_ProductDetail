"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { cleanCart, removeFromCart, updateQty } from "@/store/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="mx-auto max-w-4xl p-4">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/products" className="text-sm text-indigo-600 hover:underline">
            &larr; Continue shopping
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            Your Cart ({totalItems})
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(cleanCart())}
            className="rounded border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-center">
          <p className="text-gray-500">Your cart is empty.</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="divide-y rounded-xl border bg-white">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={72}
                    height={72}
                    className="rounded-lg border object-cover"
                  />
                  <div>
                    <Link
                      href={`/products/${item.id}`}
                      className="font-medium text-gray-900 hover:text-indigo-600"
                    >
                      {item.title}
                    </Link>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded border">
                    <button
                      type="button"
                      onClick={() =>
                        dispatch(updateQty({ id: item.id, delta: -1 }))
                      }
                      className="px-3 py-1 text-gray-700 hover:bg-gray-100"
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-sm font-medium">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        dispatch(updateQty({ id: item.id, delta: 1 }))
                      }
                      className="px-3 py-1 text-gray-700 hover:bg-gray-100"
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>

                  <p className="w-20 text-right font-semibold text-gray-900">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border bg-white p-4">
            <span className="text-lg font-medium text-gray-700">Total</span>
            <span className="text-2xl font-bold text-gray-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
