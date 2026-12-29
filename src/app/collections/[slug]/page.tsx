import React, { Suspense } from "react";
import { COLLECTIONS, getProductsByCollectionSlug } from "@/lib/catalog";
import { CollectionClient } from "@/components/CollectionClient";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];
  const initialProducts = getProductsByCollectionSlug(slug);

  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CollectionClient
        collectionName={meta.name}
        collectionTagline={meta.tagline}
        initialProducts={initialProducts}
      />
    </Suspense>
  );
}
