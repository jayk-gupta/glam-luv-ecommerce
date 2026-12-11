import { VscAccount } from "react-icons/vsc";
import { IoBagOutline, IoCloseOutline, IoMenuOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import CategoriesNav from "./CategoriesNav";
import { useState } from "react";
import { useGetCartQuery } from "@/redux/cart/cartAPI";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { Button } from "../ui/button";
import { CrossOutline } from "../Icons/Icons";
import { openLogoutDialog } from "@/redux/user/dialogSlice";
import styles from "./navbar.module.css";
import { toast } from "sonner";
import SearchBar from "./SearchBar";
import ProductSideNav from "../ProductsPage/Products/SideNavMenu/ProductsSideNav";

const navItemStyle =
  "hover:cursor-pointer hover:text-[#E80071] uppercase font-semibold";

function Navbar() {
  const [showCategories, setShowCategories] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const authTrigger = useSelector((state: RootState) => state.auth.authTrigger);
  const { data } = useGetCartQuery(authTrigger);
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const [showAccountOptions, setshowAccountOptions] = useState(false);
  // Total units in the bag: 3 of one lipstick counts as 3.
  const quantity =
    data?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;
  // Handlers for mouse events
  const handleMouseEnter = () => setShowCategories(true);
  const handleMouseLeave = () => setShowCategories(false);
  const closeMobileMenu = () => setShowMobileMenu(false);

  return (
    <>
      {/* Phones: menu, logo and icons on one row, search below.
          Large screens: everything on one row. */}
      <nav className="bg-[#FFEAF6] flex flex-wrap lg:flex-nowrap items-center gap-x-3 gap-y-2 px-4 md:px-12 py-3 lg:py-4">
        <button
          className="lg:hidden text-3xl"
          aria-label={showMobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={showMobileMenu}
          onClick={() => setShowMobileMenu((open) => !open)}
        >
          {showMobileMenu ? <IoCloseOutline /> : <IoMenuOutline />}
        </button>

        <Link
          to="/"
          className={`text-2xl xl:text-4xl text-primary whitespace-nowrap ${styles.logo}`}
          onMouseEnter={handleMouseLeave}
          onClick={closeMobileMenu}
        >
          Glam Luv
        </Link>

        <ul className="hidden lg:flex flex-1 justify-center gap-10 xl:gap-20 text-lg xl:text-xl">
          <li>
            <Link
              className={navItemStyle}
              onMouseEnter={handleMouseLeave}
              to="/about"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className={navItemStyle}
              onMouseEnter={handleMouseEnter}
              onClick={handleMouseLeave}
              to="/products"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              className={navItemStyle}
              onMouseEnter={handleMouseLeave}
              to="/contact"
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="order-last w-full lg:order-none lg:w-80">
          <SearchBar />
        </div>

        <div className="relative ml-auto lg:ml-0 flex items-center gap-3">
          {!isAuthenticated ? (
            <Link to="/login" aria-label="Log in">
              <VscAccount className="text-3xl" />
            </Link>
          ) : (
            <button
              aria-label="Account menu"
              aria-expanded={showAccountOptions}
              className="cursor-pointer"
              onClick={() => {
                setshowAccountOptions((prev) => !prev);
              }}
            >
              <VscAccount className="text-3xl" />
            </button>
          )}

          {/* account, logout box */}
          {isAuthenticated && (
            <div
              className={`
                ${
                  showAccountOptions
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }
                flex absolute z-50 top-10 right-0 flex-col text-lg bg-white shadow-lg rounded-md pt-8 pb-3 px-6
                transition-all duration-300
              `}
            >
              <Button variant="ghost" className="cursor-pointer" asChild>
                <Link
                  to="/account"
                  onClick={() => {
                    setshowAccountOptions(false);
                  }}
                >
                  Account
                </Link>
              </Button>
              <CrossOutline
                className="absolute right-2 top-2 cursor-pointer text-sm "
                onClick={() => {
                  setshowAccountOptions(false);
                }}
              />
              <Button
                variant="ghost"
                className="cursor-pointer"
                onClick={() => {
                  dispatch(openLogoutDialog());
                  setshowAccountOptions(false);
                }}
              >
                Logout
              </Button>
            </div>
          )}

          {/* cart */}
          {isAuthenticated ? (
            <Link to="/cart" className="relative" aria-label="Cart">
              <IoBagOutline className="text-3xl" />
              <span className="text-xs absolute bg-white left-4 bottom-4 px-1.5 rounded-full">
                {quantity}
              </span>
            </Link>
          ) : (
            <button
              aria-label="Cart"
              className="cursor-pointer"
              onClick={() => toast("Please login!")}
            >
              <IoBagOutline className="text-3xl" />
            </button>
          )}
        </div>
      </nav>

      {/* Phone menu: opens by tap */}
      {showMobileMenu && (
        <div className="lg:hidden border-b border-gray-200 bg-white p-4 shadow-md">
          <div className="flex gap-8 px-3 pb-4 mb-4 border-b border-gray-200">
            <Link to="/about" className={navItemStyle} onClick={closeMobileMenu}>
              About
            </Link>
            <Link to="/contact" className={navItemStyle} onClick={closeMobileMenu}>
              Contact
            </Link>
          </div>
          <ProductSideNav onSelect={closeMobileMenu} />
        </div>
      )}

      {/* Categories Navigation (desktop, on hover) */}
      {showCategories && (
        <div className="hidden lg:block" onMouseLeave={handleMouseLeave}>
          <CategoriesNav closeCategoryNav={setShowCategories} />
        </div>
      )}
    </>
  );
}

export default Navbar;
