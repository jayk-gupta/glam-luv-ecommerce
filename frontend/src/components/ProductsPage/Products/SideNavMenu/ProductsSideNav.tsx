import { Link, useLocation, useParams } from "react-router-dom";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";

const itemStyle =
  "block rounded-md px-3 py-1.5 transition-colors hover:text-primary";
const activeStyle = "bg-[#FFEAF6] text-primary font-semibold";

// The category list: a sidebar on desktop, a "Filter" panel on phones.
function ProductSideNav({ onSelect }: { onSelect?: () => void }) {
  const { subCategory } = useParams();
  // Also used in the phone menu, which is open on every page.
  const isAllProducts = useLocation().pathname === "/products";

  return (
    <nav aria-label="Categories" className="flex flex-col gap-5">
      <Link
        to="/products"
        onClick={onSelect}
        className={cn(itemStyle, isAllProducts && activeStyle)}
      >
        All products
      </Link>
      {categories.map((category) => (
        <div key={category.category}>
          <h4 className="px-3 mb-1 font-bold">{category.category}</h4>
          <ul className="space-y-1">
            {category.products.map((product) => (
              <li key={product.api}>
                <Link
                  to={`/products/${category.category.toLowerCase()}/${product.api}`}
                  onClick={onSelect}
                  className={cn(
                    itemStyle,
                    subCategory === product.api && activeStyle
                  )}
                >
                  {product.ui}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default ProductSideNav;
