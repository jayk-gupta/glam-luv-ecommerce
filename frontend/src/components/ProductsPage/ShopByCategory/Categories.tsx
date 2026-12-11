import { Link } from "react-router-dom";

const images = [
  { title: "Face", src: "/categories/face.webp", url: "/face/blush" },
  { title: "Eyes", src: "/categories/eyes.webp", url: "/eyes/eyebrow" },
  { title: "Lips", src: "/categories/lips.webp", url: "/lips/lip_liner" },
  { title: "Nails", src: "/categories/nails.webp", url: "/nails/nail_polish" },
];

function Categories() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      <h2 className="text-2xl sm:text-4xl font-bold text-center mb-6 sm:mb-10">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {images.map((img) => (
          <Link
            key={img.title}
            to={`/products${img.url}`}
            className="group relative block aspect-square overflow-hidden rounded-2xl shadow-sm transition-shadow duration-500 hover:shadow-xl"
          >
            <img
              src={img.src}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-4 pt-10 text-white">
              <p className="text-lg sm:text-xl font-semibold">{img.title}</p>
              {/* Always visible on touch screens, fades in on hover elsewhere */}
              <p className="text-xs sm:text-sm transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                Shop now →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
