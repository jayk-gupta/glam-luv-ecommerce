import React from "react";
import { Link } from "react-router-dom";
import { useAddToBag } from "@/lib/useAddToBag";
import { formatPrice } from "@/lib/formatPrice";
import ProductImage from "@/components/ui/custom/ProductImage";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    api_featured_image: string;
    price: string;
    category: string;
    product_type: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { _id, name, brand, api_featured_image, price } = product;
  const { addToBag, isAdding } = useAddToBag();

  return (
    <div className="group flex flex-col rounded-xl bg-white p-2 sm:p-4 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${_id}`} className="flex flex-1 flex-col">
        <div className="aspect-square overflow-hidden rounded-lg bg-white">
          <ProductImage
            src={api_featured_image}
            alt={name}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <p className="mt-3 min-h-4 text-xs uppercase tracking-wide text-gray-500 line-clamp-1">
          {brand}
        </p>
        <h3 className="mt-1 min-h-10 text-sm font-semibold capitalize leading-5 line-clamp-2">
          {name}
        </h3>
        <p className="mt-2 font-bold text-primary">{formatPrice(price)}</p>
      </Link>
      <button
        className="mt-3 w-full cursor-pointer rounded-md border-2 border-primary bg-white py-2 text-sm font-medium text-primary transition-colors duration-300 hover:bg-[#E80071] hover:text-white"
        onClick={() => addToBag(_id, 1)}
      >
        {isAdding ? "Adding..." : "Add to Bag"}
      </button>
    </div>
  );
};

export default ProductCard;
