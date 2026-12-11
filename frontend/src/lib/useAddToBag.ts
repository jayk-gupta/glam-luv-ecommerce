import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAddToCartMutation } from "@/redux/cart/cartAPI";
import { RootState } from "@/redux/store";

// "Add to Bag" for the product card and the product page.
export function useAddToBag() {
  const [addToCart, { isLoading }] = useAddToCartMutation();
  const { isAuthenticated, isCheckingSession } = useSelector(
    (state: RootState) => state.auth
  );
  const navigate = useNavigate();

  const askToLogIn = () => {
    toast("Please log in to add items to your bag");
    navigate("/login");
  };

  const addToBag = async (productId: string, quantity: number) => {
    if (!isAuthenticated && !isCheckingSession) {
      askToLogIn();
      return;
    }
    try {
      await addToCart({ productId, quantity }).unwrap();
      toast("Item added to cart");
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 401) askToLogIn();
      // 429 (too many requests) already shows a message in baseAPI.ts
      else if (status !== 429) toast.error("Could not add the item. Please try again.");
    }
  };

  return { addToBag, isAdding: isLoading };
}
