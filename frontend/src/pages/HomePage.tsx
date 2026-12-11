import Categories from "../components/ProductsPage/ShopByCategory/Categories";
import Reviews from "../components/HomePage/Reviews";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <Link to="/products">
        <img
          src="/LAG_holiday_shine_collection_web_desktop_banner_2.webp"
          alt="Holiday shine collection. Shop now"
          className="w-full"
        />
      </Link>
      <div className="flex flex-col justify-center items-center">
        <Categories />
        <Link to="/products" className="w-full max-w-[1800px] px-4 sm:px-10">
          <img
            src="/LAG_lip_haze_web_desktop_banner_2.webp"
            alt="New lip haze collection"
            className="w-full rounded-lg"
          />
        </Link>
        <Reviews />
      </div>
    </div>
  );
}

export default HomePage;
