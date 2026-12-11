import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useGetMeQuery } from "./redux/user/authAPI";
import { lazy } from "react";
import ProtectedRoute from "./ProtectedRoute";
import { Toaster } from "sonner";
import LogoutDialog from "./components/ui/custom/LogoutDialog";
import "./App.css";
import Layout from "./Layout/Layout";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const UserAccountPage = lazy(() => import("./pages/UserAccountPage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignUpPage = lazy(() => import("./pages/SignUpPage"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Product = lazy(() => import("./components/Product/Product"));
const FaqPage = lazy(() => import("./pages/FaqPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/cart",
        element: (
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/account",
        element: (
          <ProtectedRoute>
            <UserAccountPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/products/:category/:subCategory",
        element: <ProductsPage />,
      },
      {
        path: "/product/:id",
        element: <Product />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignUpPage />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/faq",
        element: <FaqPage />,
      },
    ],
  },
]);
function App() {
  // Asks the backend who is logged in. authSlice listens for the answer.
  useGetMeQuery();
  return (
    <div className="w-full bg-[#FAFAFA]">
      <RouterProvider router={router} />
      <Toaster />
      <LogoutDialog />
    </div>
  );
}

export default App;
