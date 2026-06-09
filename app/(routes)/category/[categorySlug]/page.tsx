"use client";
import { useGetCategoryProduct } from "@/api/getCategoryProduct";
import { Separator } from "@/components/ui/separator";
import { ResponseType } from "@/types/response";
import { useParams } from "next/navigation";
import FiltersControlsCategory from "./components/filters-controls-category";
import SkeletonSchema from "@/components/skeletonSchema";
import ProductCard from "./components/product-card";
import { useState } from "react";

export default function Page() {
  const params = useParams();
  const { categorySlug } = params;
  const { result, loading }: ResponseType = useGetCategoryProduct(categorySlug as string);
  const [filterMunicipality, setFilterMunicipality] = useState("");

  const filteredProducts =
    result !== null &&
    !loading &&
    (filterMunicipality === ""
      ? result
      : result.filter(
          (product: any) => product.municipality === filterMunicipality
        ));

  return (
    <div className="max-w-6xl py-4 mx-auto sm:py-16 sm:px-24">
      {result !== null && !loading && result.length !== 0 && (
        <h1 className="text-3xl font-medium">
          {result[0].category?.categoryName}
        </h1>
      )}
      <Separator />
      <div className="sm:flex sm:justify-between">
        <FiltersControlsCategory setFilterMunicipality={setFilterMunicipality} />
        <div className="grid gap-5 mt-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
          {loading && <SkeletonSchema grid={3} />}
          {filteredProducts !== null &&
            !loading &&
            filteredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          {filteredProducts !== null &&
            !loading &&
            filteredProducts.length === 0 && (
              <p>No hay servicios con este filtro.</p>
            )}
        </div>
      </div>
    </div>
  );
}