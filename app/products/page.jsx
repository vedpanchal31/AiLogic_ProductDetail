import { getProducts } from "@/lib/api";
import React, { Suspense } from "react";
import { logout } from "../action";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import CartBadge from "@/components/CartBadge";

async function ProductContent({ searchParams }) {
  const { q = "" } = await searchParams;
  const products = await getProducts(q);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Products</h1>
        <form action="/products" className="flex gap-2">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search..."
            className="rounded border bg-white p-2"
          />
          <button className="rounded bg-indigo-600 px-3 text-white hover:bg-indigo-700">
            Search
          </button>
        </form>
        <div className="flex items-center gap-2">
          <CartBadge />
          <form action={logout}>
            <button className="rounded border bg-white px-3 py-2 text-sm hover:bg-gray-100">
              Logout
            </button>
          </form>
        </div>
      </div>

      {products.length === 0 && <p>No Products Available</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-xl border bg-white p-3 hover:shadow"
          >
            <Link href={`/products/${p.id}`} className="block">
              <Image
                src={p.thumbnail}
                alt={p.title}
                width={200}
                height={200}
                className="mx-auto"
              />
              <h2 className="mt-2 font-medium text-gray-900">{p.title}</h2>
              <p className="text-sm text-gray-500">{p.category}</p>
              <p className="mt-1 font-semibold text-gray-900">${p.price}</p>
            </Link>
            <AddToCartButton product={p} className="mt-3 w-full" />
          </div>
        ))}
      </div>
    </>
  );
}

const ProductPage = ({ searchParams }) => {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <Suspense fallback={<p className="text-gray-600">Loading....</p>}>
        <ProductContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
};

export default ProductPage;
