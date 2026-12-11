import ProductCard from "../../Product/Product Card/ProductCard";
import { useParams } from "react-router-dom";
import { useGetProductsQuery } from "../../../redux/product/productsAPI";
import { useState } from "react";
import ProductCardSkeleton from "@/components/ui/custom/ProductCardSkeleton";
import { categories } from "@/lib/categories";

// The backend sends 10 products per page.
const PAGE_SIZE = 10;
const gridStyle =
  "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-5";

function Products() {
  // The filter comes from the URL, so refresh and shared links keep it.
  const { subCategory } = useParams<{ subCategory: string }>();
  const productLabel = categories
    .flatMap((category) => category.products)
    .find((product) => product.api === subCategory)?.ui;
  const [page, setPage] = useState(1);

  const { data, currentData, isFetching, isError, error } = useGetProductsQuery(
    { product_type: subCategory, page }
  );
  // isFetching is true for every request, including Next and Previous.
  // currentData is empty until this exact page has arrived.
  const isLoadingPage = isFetching && !currentData;

  const products = data?.products || [];
  const totalPages = data?.totalPages || 1;
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const renderContent = () => {
    // Loading UI
    if (isLoadingPage) {
      return (
        <div className={gridStyle} aria-label="Loading products">
          {Array.from({ length: PAGE_SIZE }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      );
    }
    // Error
    if (isError) {
      return (
        <p className="text-red-500 text-center">
          Error:{" "}
          {error instanceof Error ? error.message : "Something went wrong"}
        </p>
      );
    }
    if (products.length === 0) {
      return <p className="text-center">No products available.</p>;
    }
    // Render products: products conatiner
    return (
      <div className={`${gridStyle} animate-fade-in`}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    );
  };

  const pageButton =
    "rounded-md bg-[#EB008B] px-4 py-2 text-sm text-white transition-colors enabled:cursor-pointer enabled:hover:bg-[#ff029e] disabled:opacity-40";

  return (
    <div className="flex-1 min-w-0">
      <h2 className="text-2xl sm:text-4xl py-4 font-semibold">
        {productLabel || "Products"}
      </h2>
      {renderContent()}

      {/* Pagination */}
      <div className="py-10 items-center justify-center flex gap-4">
        <button
          disabled={page <= 1 || isLoadingPage}
          className={pageButton}
          onClick={() => {
            scrollToTop();
            setPage((prev) => prev - 1);
          }}
        >
          Previous
        </button>
        <span className="text-sm">
          Page {page}
          {data && ` of ${totalPages}`}
        </span>
        <button
          className={pageButton}
          disabled={page >= totalPages || isLoadingPage}
          onClick={() => {
            scrollToTop();
            setPage((prev) => prev + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Products;
