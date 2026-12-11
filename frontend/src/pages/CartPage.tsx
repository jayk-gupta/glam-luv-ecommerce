import Cart from "@/components/Cart/Cart";
import { useGetCartQuery } from "@/redux/cart/cartAPI";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";

function CartPage() {
  const authTrigger = useSelector((state: RootState) => state.auth.authTrigger);
  const skipQuery = !authTrigger;
  const { data, isLoading, error } = useGetCartQuery(authTrigger, {
    skip: skipQuery,
  });

  if (isLoading) return <p>Loading cart...</p>;
  if (error && !skipQuery) return <p>Something went wrong loading your cart.</p>;
  return (
    <div className="mx-auto w-full max-w-6xl px-3 sm:px-6 pb-8">
      <h2 className="text-2xl sm:text-3xl font-bold my-6">🛒 Your Cart</h2>
      <Cart items={data?.items || []} />
    </div>
  );
}

export default CartPage;
