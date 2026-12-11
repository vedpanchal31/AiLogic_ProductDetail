const BASE = "https://dummyjson.com";

export async function getProducts(q = "") {
  const url = q
    ? `${BASE}/products/search?q=${encodeURIComponent(q)}`
    : `${BASE}/products?limit=20`;

  const res = await fetch(url);

  if (!res.ok) throw new Error("Failed to fetch the products");

  const data = await res.json();
  return data.products;
}

export async function getProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);

  if (!res.ok) return null;

  return res.json();
}
