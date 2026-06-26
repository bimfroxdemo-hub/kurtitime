import { useSearchParams } from "react-router-dom";
import { useState } from "react";

import KurtiProductCard from "../components/KurtiProductCard";
import ladies from "../data/ladies";

function Ladies() {
  const [params] = useSearchParams();
  const category = params.get("category");

  // 🟢 Selected products (bulk order future use)
  const [selectedProducts, setSelectedProducts] = useState([]);

  // 🟢 FILTER PRODUCTS BY CATEGORY
  const filteredProducts = category
    ? ladies.filter((item) => item.category === category)
    : ladies;

  // 🟢 SELECT / DESELECT PRODUCT
  const toggleSelect = (product) => {
    setSelectedProducts((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  return (
    <section className="bg-gray-50 min-h-screen pt-28 md:pt-32 pb-12 px-6">

      <div className="max-w-7xl mx-auto">

        {/* 🟣 HEADER */}
        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              {category
                ? `${category} Kurtis`
                : "Ladies Kurti Collection"}
            </h1>

            <p className="text-gray-500 mt-2">
              Explore latest ladies kurti designs
            </p>
          </div>

          <span className="bg-pink-100 text-pink-600 px-5 py-2 rounded-full">
            {filteredProducts.length} Products
          </span>

        </div>

        {/* 🟢 PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-4
            gap-7
          ">

            {filteredProducts.map((product) => (
              <KurtiProductCard
                key={product.id}
                product={product}
                onSelect={toggleSelect}
                isSelected={selectedProducts.some(
                  (p) => p.id === product.id
                )}
              />
            ))}

          </div>
        ) : (
          /* ❌ EMPTY STATE */
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">
              No Products Found
            </h2>
            <p className="text-gray-500">
              This category is empty
            </p>
          </div>
        )}

        {/* 🛒 BOTTOM BULK BUTTON */}
        {selectedProducts.length > 0 && (
          <div className="
            fixed
            bottom-6
            right-6
            bg-black
            text-white
            px-6
            py-3
            rounded-full
            shadow-lg
          ">
            Bulk Order ({selectedProducts.length})
          </div>
        )}

      </div>
    </section>
  );
}

export default Ladies;