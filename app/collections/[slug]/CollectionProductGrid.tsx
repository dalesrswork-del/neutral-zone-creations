"use client";

import { useMemo, useState } from "react";
import ProductCard, { type SalesChannel } from "../../components/ProductCard";

type CollectionProduct = {
  id: string;
  title: string;
  price: string;
  subtitle: string;
  numericPrice: number;
  createdAt: string;
  imagePath: string;
  imageAlt: string;
  imageAvailable: boolean;
  salesChannel: SalesChannel;
  websiteUrl: string;
  etsyUrl: string;
  tags: string[];
  isFeatured: boolean;
};

type SortOption = "featured" | "newest" | "price-low-high" | "price-high-low";

const collectionFilters = [
  { label: "Personalized", tag: "personalized" },
  { label: "Gift Ready", tag: "gift ready" },
  { label: "Under $50", tag: "under 50" },
  { label: "Team Orders", tag: "team orders" },
  { label: "Seasonal", tag: "seasonal" },
];

function sortProducts(products: CollectionProduct[], sortOption: SortOption) {
  return [...products].sort((firstProduct, secondProduct) => {
    if (sortOption === "newest") {
      return (
        new Date(secondProduct.createdAt).getTime() -
        new Date(firstProduct.createdAt).getTime()
      );
    }

    if (sortOption === "price-low-high") {
      return firstProduct.numericPrice - secondProduct.numericPrice;
    }

    if (sortOption === "price-high-low") {
      return secondProduct.numericPrice - firstProduct.numericPrice;
    }

    if (firstProduct.isFeatured !== secondProduct.isFeatured) {
      return Number(secondProduct.isFeatured) - Number(firstProduct.isFeatured);
    }

    return (
      new Date(secondProduct.createdAt).getTime() -
      new Date(firstProduct.createdAt).getTime()
    );
  });
}

export default function CollectionProductGrid({
  collectionTitle,
  products,
}: {
  collectionTitle: string;
  products: CollectionProduct[];
}) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const visibleProducts = useMemo(() => {
    const filteredProducts =
      activeFilters.length === 0
        ? products
        : products.filter((product) =>
            activeFilters.some((filter) => product.tags.includes(filter)),
          );

    return sortProducts(filteredProducts, sortOption);
  }, [activeFilters, products, sortOption]);

  function toggleFilter(filterTag: string) {
    setActiveFilters((currentFilters) =>
      currentFilters.includes(filterTag)
        ? currentFilters.filter((tag) => tag !== filterTag)
        : [...currentFilters, filterTag],
    );
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 rounded-[1.5rem] bg-white/75 p-4 shadow-[0_14px_35px_rgba(13,39,66,0.05)] ring-1 ring-stone-200/80 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7b2635]">
            Filter
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {collectionFilters.map((filter) => {
              const isActive = activeFilters.includes(filter.tag);

              return (
                <button
                  key={filter.tag}
                  type="button"
                  data-filter-tag={filter.tag}
                  aria-pressed={isActive}
                  onClick={() => toggleFilter(filter.tag)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635] ${
                    isActive
                      ? "border-[#7b2635]/50 bg-[#7b2635] text-white shadow-[0_10px_22px_rgba(123,38,53,0.16)]"
                      : "border-[#0d2742]/15 bg-[#faf7f2] text-[#0d2742] hover:border-[#7b2635]/35 hover:bg-[#f3e8e7] hover:text-[#7b2635]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7b2635] sm:min-w-56">
          Sort
          <select
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value as SortOption)}
            className="rounded-full border border-[#0d2742]/15 bg-[#faf7f2] px-4 py-3 text-sm font-semibold normal-case tracking-normal text-[#0d2742] outline-none transition focus:border-[#7b2635]"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
          </select>
        </label>
      </div>

      {visibleProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              title={product.title}
              collection={collectionTitle}
              price={product.price}
              subtitle={product.subtitle}
              imagePath={product.imagePath}
              imageAlt={product.imageAlt}
              imageAvailable={product.imageAvailable}
              salesChannel={product.salesChannel}
              websiteUrl={product.websiteUrl}
              etsyUrl={product.etsyUrl}
              tags={product.tags}
              isFeatured={product.isFeatured}
              createdAt={product.createdAt}
              imageNumber={index + 1}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[1.5rem] bg-white/75 p-8 text-center shadow-[0_14px_35px_rgba(13,39,66,0.05)] ring-1 ring-stone-200/80">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7b2635]">
            No products found
          </p>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Try another filter to see more personalized favorites.
          </p>
        </div>
      )}
    </>
  );
}
