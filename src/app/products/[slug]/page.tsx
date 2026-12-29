import React from "react";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
  getProductSpecs,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const specs = getProductSpecs(product);
  const related = getAllProducts()
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);

  return (
    <ProductDetailClient product={product} specs={specs} related={related} />
  );
}
