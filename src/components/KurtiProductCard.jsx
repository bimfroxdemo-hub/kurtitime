import { useNavigate } from "react-router-dom";

function KurtiProductCard({ product, onSelect, isSelected }) {
  const navigate = useNavigate();

  return (
    <div className="
      bg-white
      rounded-2xl
      shadow-md
      overflow-hidden
      hover:shadow-xl
      transition
      border
      border-gray-100
    ">

      {/* 🖼️ IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="
            h-96
            w-full
            object-cover
            hover:scale-110
            transition
            duration-500
          "
        />

        {/* NEW badge */}
        <span className="
          absolute
          top-3
          left-3
          bg-pink-600
          text-white
          px-3
          py-1
          rounded-full
          text-sm
        ">
          New
        </span>

        {/* SELECT CHECKBOX (for bulk order future) */}
        <div className="
          absolute
          top-3
          right-3
          bg-white
          p-2
          rounded-full
          shadow
        ">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(product)}
            className="w-4 h-4 cursor-pointer"
          />
        </div>

      </div>

      {/* 📦 DETAILS */}
      <div className="p-4">

        {/* Category */}
        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        {/* Title */}
        <h2 className="text-xl font-semibold mt-1">
          {product.title}
        </h2>

        {/* Price */}
        <p className="text-pink-600 font-bold text-lg mt-2">
          {product.price}
        </p>

        {/* Fabric */}
        <p className="text-sm text-gray-500 mt-2">
          Fabric: {product.fabric}
        </p>

        {/* Colors preview */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {product.colors?.map((color) => (
            <span
              key={color}
              className="
                bg-gray-100
                px-3
                py-1
                rounded-full
                text-xs
              "
            >
              {color}
            </span>
          ))}
        </div>

        {/* 👁️ VIEW PRODUCT BUTTON */}
        <button
          onClick={() => navigate(`/product/${product.id}`)}
          className="
            w-full
            bg-black
            text-white
            mt-4
            py-3
            rounded-lg
            hover:bg-pink-600
            transition
          "
        >
          View Product
        </button>

      </div>
    </div>
  );
}

export default KurtiProductCard;