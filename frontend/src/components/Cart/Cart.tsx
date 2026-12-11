import {
  useClearCartMutation,
  useRemoveFromCartMutation,
  useUpdateCartItemMutation,
} from "@/redux/cart/cartAPI";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { toast } from "sonner";
import ProductImage from "../ui/custom/ProductImage";
import { formatPrice, formatRupees, toRupees } from "@/lib/formatPrice";

interface CartItem {
  product: {
    _id: string;
    name: string;
    price: number;
    api_featured_image: string;
  };
  quantity: number;
}

const Cart = ({ items }: { items: CartItem[] }) => {
  const [updateCartItem] = useUpdateCartItemMutation();
  const [removeFromCart] = useRemoveFromCartMutation();
  const [clearCart] = useClearCartMutation();

  const handleUpdate = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart({ productId });
      return;
    }
    await updateCartItem({ productId, quantity });
  };
  const handleRemove = async (productId: string) => {
    try {
      await removeFromCart({ productId }).unwrap();
      toast("Item removed from cart");
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };
  const handleClear = async () => {
    try {
      await clearCart().unwrap();
      toast("Cart cleared");
    } catch {
      toast.error("Could not clear the cart. Please try again.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="mb-4">Your cart is empty.</p>
        <Button asChild>
          <Link to="/products">Browse products</Link>
        </Button>
      </div>
    );
  }

  // Adds up the same rounded rupee prices that are shown on each row.
  const total = items.reduce(
    (sum, item) => sum + (toRupees(item.product.price) ?? 0) * item.quantity,
    0
  );
  const hasUnpriced = items.some(
    (item) => toRupees(item.product.price) === null
  );
  const units = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
      <div className="flex flex-1 flex-col rounded-xl bg-white shadow-sm p-3 sm:p-4">
        {items.map((item) => (
          <div
            key={item.product._id}
            className="flex gap-3 sm:gap-6 border-b border-gray-200 py-4"
          >
            <Link to={`/product/${item.product._id}`} className="shrink-0">
              <ProductImage
                src={item.product.api_featured_image}
                alt={item.product.name}
                className="w-20 h-20 sm:w-32 sm:h-32 rounded"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-semibold capitalize line-clamp-2">
                  {item.product.name}
                </p>
                <p className="mt-1 font-medium text-primary">
                  {formatPrice(item.product.price)}
                </p>
              </div>
              {/*   QUANTITY */}
              <div className="flex shrink-0 items-center gap-3">
                <Button
                  aria-label="Decrease quantity"
                  onClick={() =>
                    handleUpdate(item.product._id, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </Button>
                <span className="w-6 text-center font-semibold">
                  {item.quantity}
                </span>
                <Button
                  aria-label="Increase quantity"
                  onClick={() =>
                    handleUpdate(item.product._id, item.quantity + 1)
                  }
                >
                  +
                </Button>
                <Button
                  variant="ghost"
                  className="cursor-pointer"
                  onClick={() => handleRemove(item.product._id)}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
        <div className="pt-4">
          <Button variant="outline" className="cursor-pointer" onClick={handleClear}>
            Clear Cart
          </Button>
        </div>
      </div>

      <div className="flex w-full lg:w-80 flex-col gap-4 rounded-xl bg-white p-5 shadow-sm">
        <h4 className="border-b border-gray-200 pb-3 text-2xl font-semibold">
          Summary
        </h4>
        <p className="flex justify-between">
          <span>Total items</span>
          <span>{units}</span>
        </p>
        <p className="flex justify-between text-lg">
          <span>Subtotal</span>
          <span className="font-bold">{formatRupees(total)}</span>
        </p>
        {hasUnpriced && (
          <p className="text-sm text-gray-500">
            Items without a price are not included.
          </p>
        )}
        <Button>Proceed to payment</Button>
      </div>
    </div>
  );
};

export default Cart;
