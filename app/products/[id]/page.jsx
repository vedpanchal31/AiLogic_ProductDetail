import { getProduct } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React, { Suspense } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import CartBadge from "@/components/CartBadge";

async function ProductInfo({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return (
    <div className="mt-4 flex flex-col gap-6 rounded-xl border bg-white p-6 md:flex-row">
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={300}
        height={300}
        className="mx-auto object-contain"
      />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="mt-3 text-gray-700">{product.description}</p>
          <p className="mt-3 text-2xl font-semibold text-gray-900">
            ${product.price}
          </p>
          <p className="mt-1 font-semibold text-amber-600">
            Rating: {product.rating}
          </p>
        </div>

        <div className="mt-6">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetail({ params }) {
  return (
    <main className="mx-auto max-w-3xl p-4">
      <div className="flex items-center justify-between">
        <Link href="/products" className="text-indigo-600 hover:underline">
          &larr; Back
        </Link>
        <CartBadge />
      </div>

      <Suspense fallback={<p className="mt-4 text-gray-500">Loading....</p>}>
        <ProductInfo params={params} />
      </Suspense>
    </main>
  );
}
