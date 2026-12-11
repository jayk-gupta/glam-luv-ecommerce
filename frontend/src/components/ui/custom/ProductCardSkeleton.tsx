import { Skeleton } from "../skeleton";

// Same shape and spacing as ProductCard, so nothing jumps when data arrives.
const ProductCardSkeleton = () => {
  return (
    <div className="flex flex-col rounded-xl bg-white p-2 sm:p-4 shadow-sm">
      <Skeleton className="aspect-square w-full rounded-lg bg-gray-100" />
      <Skeleton className="mt-3 h-4 w-1/3 bg-gray-100" />
      <div className="mt-1 min-h-10">
        <Skeleton className="h-5 w-3/4 bg-gray-100" />
      </div>
      <Skeleton className="mt-2 h-6 w-1/4 bg-gray-100" />
      <Skeleton className="mt-3 h-10 w-full rounded-md bg-gray-100" />
    </div>
  );
};

export default ProductCardSkeleton;
