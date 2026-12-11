import { useSearchProductsQuery } from "@/redux/product/productsAPI";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../ui/input";
import { useRef } from "react";
import ProductImage from "../ui/custom/ProductImage";
import { formatPrice } from "@/lib/formatPrice";

function SearchBar() {
  const [query, setQuery] = useState<string>("");
  const [dropDownVisible, setDropdownVisible] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const navigate = useNavigate();

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setDropdownVisible(query.length >= 2);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Add a small delay to prevent dropdown from hiding when clicking on items
    setTimeout(() => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.relatedTarget as Node)
      ) {
       setDropdownVisible(false);
      }
    }, 100);
  };


  const { data: results = [], isLoading, error } = useSearchProductsQuery(debouncedQuery, {
    skip: debouncedQuery.length < 2,
  }
  );



  const handleSelect = (id: string) => {
    setQuery("");
    setDebouncedQuery("");
    setDropdownVisible(false);
    navigate(`/product/${id}`);
  };


  return (
    <div ref={wrapperRef} className="relative w-full ">
      <Input
        type="text"
        placeholder="Search by name, brand or type..."
        aria-label="Search products"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => {
          if (query.length >= 2) setDropdownVisible(true);
        }}
        onBlur={handleBlur}
        className="w-full bg-white"
      />

      {dropDownVisible && (
        <div
          className="absolute z-50 mt-1 w-full bg-white border border-pink-500 text-black rounded-md shadow-lg max-h-72 overflow-y-auto text-left"
          onMouseDown={(e) => e.preventDefault()}
        >
          {isLoading ? (
            <div className="p-4 text-sm text-gray-500">Loading...</div>
          ) : error ? (
            <div className="p-4 text-sm text-red-500">
              Error loading results
            </div>
          ) : results.length === 0 ? (
            <div className="p-4 text-sm text-gray-500">No results found</div>
          ) : (
            results.map((product) => (
              <button
                type="button"
                key={product._id}
                onClick={() => handleSelect(product._id)}
                className="flex w-full items-center gap-3 px-4 py-2 text-left cursor-pointer hover:bg-pink-100"
              >
                <ProductImage
                  src={product.api_featured_image}
                  alt=""
                  className="w-10 h-10 shrink-0 rounded"
                />
                <span className="min-w-0">
                  <span className="block font-medium text-sm">{product.name}</span>
                  <span className="block text-xs text-gray-600">
                    {product.brand} · {formatPrice(product.price)}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
