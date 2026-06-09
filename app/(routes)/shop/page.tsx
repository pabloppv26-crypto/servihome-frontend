"use client";
import { useGetFeaturedProducts } from "@/api/useGetFeaturedProducts";
import { ResponseType } from "@/types/response";
import SkeletonSchema from "@/components/skeletonSchema";
import ProductCard from "@/app/(routes)/category/[categorySlug]/components/product-card";

export default function Page() {
  const { result, loading }: ResponseType = useGetFeaturedProducts();

  return (
    <div className="max-w-6xl py-4 mx-auto sm:py-16 sm:px-24">
      <h1 className="px-6 pb-4 text-3xl sm:pb-8">Todos los servicios</h1>
      <div className="grid gap-5 mt-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
        {loading && <SkeletonSchema grid={3} />}
        {result !== null &&
          !loading &&
          result.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </div>
  );
}