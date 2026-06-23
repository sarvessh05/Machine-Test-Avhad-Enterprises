import { queryOptions } from "@tanstack/react-query";

const BASE = "https://fakestoreapi.com";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  if (data === null || data === undefined) throw new Error("No data returned");
  return data as T;
}

export const fetchProducts = () => getJson<Product[]>(`${BASE}/products`);
export const fetchProduct = (id: string | number) =>
  getJson<Product>(`${BASE}/products/${id}`);
export const fetchCategories = () => getJson<string[]>(`${BASE}/products/categories`);
export const fetchByCategory = (category: string) =>
  getJson<Product[]>(`${BASE}/products/category/${encodeURIComponent(category)}`);

export const productsQuery = () =>
  queryOptions({ queryKey: ["products"], queryFn: fetchProducts, staleTime: 60_000 });

export const productQuery = (id: string) =>
  queryOptions({ queryKey: ["product", id], queryFn: () => fetchProduct(id), staleTime: 60_000 });

export const categoriesQuery = () =>
  queryOptions({ queryKey: ["categories"], queryFn: fetchCategories, staleTime: 5 * 60_000 });

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function titleCase(str: string): string {
  return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Derive simple product "features" from the description for the detail page. */
export function deriveFeatures(p: Product): string[] {
  const base = [
    `Category: ${titleCase(p.category)}`,
    `Rated ${p.rating.rate.toFixed(1)} / 5 by ${p.rating.count} customers`,
    "Free shipping on orders over $50",
    "30-day hassle-free returns",
    "Secure checkout & buyer protection",
  ];
  return base;
}
