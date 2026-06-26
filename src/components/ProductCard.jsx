import { Link } from "react-router-dom";
import { HiOutlineShoppingBag } from "react-icons/hi2";

function ProductCard({ product }) {
  return (
    <div className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="h-96 w-full object-cover group-hover:scale-110 transition duration-500"
        />

        {/* NEW BADGE */}
        <span className="absolute top-3 left-3 bg-pink-100 text-pink-700 border border-pink-200 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
          New
        </span>

        {/* BAG BUTTON */}
        <button className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow-md hover:bg-pink-50 transition">
          <HiOutlineShoppingBag className="text-gray-700" />
        </button>

        {/* GRADIENT OVERLAY (HOVER EFFECT) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition"></div>

      </div>

      {/* DETAILS */}
      <div className="p-5">

        {/* CATEGORY */}
        <p className="text-xs uppercase tracking-wider text-gray-400">
          {product.category}
        </p>

        {/* TITLE */}
        <h2 className="text-lg font-semibold mt-1 text-gray-900 group-hover:text-pink-600 transition">
          {product.title}
        </h2>

        {/* PRICE */}
        <p className="text-pink-600 font-bold text-lg mt-2">
          {product.price}
        </p>

        {/* BUTTON */}
        <Link
          to={`/product/${product.id}`}
          className="block mt-5 text-center py-3 rounded-2xl bg-gray-900 text-white font-medium hover:bg-pink-600 transition"
        >
          View Product
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;