import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useGetProductByIdQuery } from "../../redux/product/productsAPI";
import ProductColors from "./ProductColors";
import ProductCartValue from "./ProductCartValue";
import ProductImage from "@/components/ui/custom/ProductImage";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddToBag } from "@/lib/useAddToBag";
import { formatPrice } from "@/lib/formatPrice";
import { categories } from "@/lib/categories";

const pageStyle = "mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-10";
const gridStyle = "grid gap-6 md:grid-cols-2 md:gap-12";

const ProductDetails = ({ id }: { id: string }) => {
  const { data: product, isLoading, isError } = useGetProductByIdQuery(id);

  // Add to cart
  const { addToBag, isAdding } = useAddToBag();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className={pageStyle} aria-label="Loading product">
        <Skeleton className="mb-4 sm:mb-6 h-5 w-48 bg-gray-200" />
        <div className={gridStyle}>
          <Skeleton className="aspect-square w-full rounded-2xl bg-gray-200" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-4 w-1/4 bg-gray-200" />
            <Skeleton className="h-10 w-3/4 bg-gray-200" />
            <Skeleton className="h-8 w-1/3 bg-gray-200" />
            <Skeleton className="h-24 w-full bg-gray-200" />
            <Skeleton className="h-12 w-full bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }
  if (isError || !product)
    return <p className="py-20 text-center">Product not found!</p>;

  // Used for the breadcrumb: which category does this product type belong to?
  const category = categories.find((c) =>
    c.products.some((p) => p.api === product.product_type)
  );
  const type = category?.products.find((p) => p.api === product.product_type);

  return (
    <div className={`${pageStyle} animate-fade-in`}>
      <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6 text-sm text-gray-500">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-primary">
          Products
        </Link>
        {category && type && (
          <>
            <span className="mx-2">/</span>
            <Link
              to={`/products/${category.category.toLowerCase()}/${type.api}`}
              className="hover:text-primary"
            >
              {type.ui}
            </Link>
          </>
        )}
      </nav>

      <div className={gridStyle}>
        <div className="self-start md:sticky md:top-6">
          <div className="aspect-square rounded-2xl bg-white p-4 sm:p-8 shadow-sm">
            <ProductImage
              src={product.api_featured_image}
              alt={product.name}
              className="h-full w-full rounded-lg"
            />
          </div>
        </div>

        {/* product details */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-500">
              {product.brand}
            </p>
            <h1 className="mt-1 text-2xl sm:text-4xl font-bold capitalize leading-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>
          </div>

          <ProductColors colors={product.product_colors ?? []} />

          <div className="flex items-stretch gap-3 sm:gap-4">
            <ProductCartValue quantity={quantity} setQuantity={setQuantity} />
            <button
              className="flex-1 cursor-pointer rounded-lg border-2 border-primary bg-primary py-3 font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#E80071]"
              onClick={() => addToBag(product._id, quantity)}
            >
              {isAdding ? "Adding..." : "Add to Bag"}
            </button>
          </div>

          {product.description && (
            <div className="border-t border-gray-200 pt-5">
              <h2 className="mb-2 text-lg font-semibold">About this item</h2>
              <p className="leading-7 text-gray-700">{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// A new key for each product resets the chosen shade and quantity.
const Product = () => {
  const { id } = useParams<{ id: string }>(); // Get product ID from URL
  return <ProductDetails key={id} id={id!} />;
};

export default Product;
