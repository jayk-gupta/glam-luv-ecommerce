import { useState } from "react";
import { useParams } from "react-router-dom";
import { IoOptionsOutline } from "react-icons/io5";
import ProductSideNav from "@/components/ProductsPage/Products/SideNavMenu/ProductsSideNav";
import Products from "../components/ProductsPage/Products/Products";

function ProductsPage() {
  const { subCategory } = useParams();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="flex flex-col md:flex-row md:gap-8 bg-gray-100 px-3 sm:px-6 pb-12">
      {/* Phones: categories open from a button */}
      <div className="md:hidden pt-4">
        <button
          className="flex items-center gap-2 rounded-md border-2 border-primary bg-white px-4 py-2 text-sm font-medium text-primary"
          aria-expanded={showFilters}
          onClick={() => setShowFilters((open) => !open)}
        >
          <IoOptionsOutline /> Filter
        </button>
        {showFilters && (
          <div className="mt-3 rounded-xl bg-white p-3 shadow-md">
            <ProductSideNav onSelect={() => setShowFilters(false)} />
          </div>
        )}
      </div>

      {/* Desktop: sidebar that stays in view while scrolling */}
      <aside className="hidden md:block w-56 shrink-0">
        <div className="sticky top-4 mt-4 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-xl bg-white p-3 shadow-sm">
          <h3 className="px-3 pb-3 mb-3 text-xl font-semibold border-b border-gray-200">
            Categories
          </h3>
          <ProductSideNav />
        </div>
      </aside>

      {/* A new key per category starts again at page 1 */}
      <Products key={subCategory ?? "all"} />
    </div>
  );
}

export default ProductsPage;
