import { useSearchParams } from "react-router-dom";
import { useState } from "react";

import KurtiProductCard from "../components/KurtiProductCard";
import products from "../data/products";

function Collection() {
  const [params] = useSearchParams();
  const category = params.get("category");

  const [color, setColor] = useState("");
  const [fabric, setFabric] = useState("");
  const [price, setPrice] = useState("");

  const [open, setOpen] = useState({
    color: true,
    fabric: false,
    price: false,
  });

  let filteredProducts = category
    ? products.filter(item => item.category === category)
    : products;

  if (color) {
    filteredProducts = filteredProducts.filter(item =>
      item.colors?.includes(color)
    );
  }

  if (fabric) {
    filteredProducts = filteredProducts.filter(item =>
      item.fabric === fabric
    );
  }

  if (price === "low") {
    filteredProducts = filteredProducts.filter(
      item =>
        parseInt(item.price.replace("₹", "").replace(",", "")) < 1500
    );
  }

  if (price === "high") {
    filteredProducts = filteredProducts.filter(
      item =>
        parseInt(item.price.replace("₹", "").replace(",", "")) >= 1500
    );
  }

  return (
   <section className="bg-white min-h-screen pt-28 md:pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-bold mb-10 text-gray-900">
          {category ? `${category} Collection` : "All Collection"}
        </h1>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* SIDEBAR FILTER */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 h-fit sticky top-6">

            {/* CLEAR BUTTON */}
            <button
              onClick={() => {
                setColor("");
                setFabric("");
                setPrice("");
              }}
              className="w-full mb-6 py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-black transition"
            >
              Clear Filters
            </button>

            {/* COLOR */}
            <div className="mb-6">

              <button
                onClick={() =>
                  setOpen({ ...open, color: !open.color })
                }
                className="w-full flex justify-between items-center font-semibold text-gray-800"
              >
                Color
                <span className="text-pink-500">{open.color ? "−" : "+"}</span>
              </button>

              {open.color && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Pink","Blue","Red","Black","White","Green"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`px-4 py-2 rounded-full text-sm border transition
                        ${color === c
                          ? "bg-pink-100 border-pink-400 text-pink-700"
                          : "bg-white hover:bg-gray-50 text-gray-700"
                        }
                      `}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* FABRIC */}
            <div className="mb-6">

              <button
                onClick={() =>
                  setOpen({ ...open, fabric: !open.fabric })
                }
                className="w-full flex justify-between items-center font-semibold text-gray-800"
              >
                Fabric
                <span className="text-pink-500">{open.fabric ? "−" : "+"}</span>
              </button>

              {open.fabric && (
                <div className="mt-4 space-y-2">
                  {["Cotton","Silk","Rayon","Georgette","Linen"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFabric(f)}
                      className={`w-full text-left px-4 py-2 rounded-xl border transition
                        ${fabric === f
                          ? "bg-pink-100 border-pink-400 text-pink-700"
                          : "bg-white hover:bg-gray-50"
                        }
                      `}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* PRICE */}
            <div>

              <button
                onClick={() =>
                  setOpen({ ...open, price: !open.price })
                }
                className="w-full flex justify-between items-center font-semibold text-gray-800"
              >
                Price
                <span className="text-pink-500">{open.price ? "−" : "+"}</span>
              </button>

              {open.price && (
                <div className="mt-4 space-y-2">

                  <button
                    onClick={() => setPrice("low")}
                    className={`w-full px-4 py-2 rounded-xl border transition
                      ${price === "low"
                        ? "bg-pink-100 border-pink-400 text-pink-700"
                        : "bg-white hover:bg-gray-50"
                      }
                    `}
                  >
                    Below ₹1500
                  </button>

                  <button
                    onClick={() => setPrice("high")}
                    className={`w-full px-4 py-2 rounded-xl border transition
                      ${price === "high"
                        ? "bg-pink-100 border-pink-400 text-pink-700"
                        : "bg-white hover:bg-gray-50"
                      }
                    `}
                  >
                    Above ₹1500
                  </button>

                </div>
              )}

            </div>

          </div>

          {/* PRODUCTS */}
          <div className="lg:col-span-3">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">

              {filteredProducts.map(product => (
                <KurtiProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Collection;