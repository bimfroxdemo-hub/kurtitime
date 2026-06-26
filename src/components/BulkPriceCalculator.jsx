import { useState } from "react";

export default function BulkPriceCalculator() {
  const [qty, setQty] = useState(1);
  const pricePerPiece = 499;

  const getDiscount = (qty) => {
    if (qty >= 100) return 25;
    if (qty >= 50) return 15;
    if (qty >= 20) return 10;
    return 0;
  };

  const discount = getDiscount(qty);

  const total = qty * pricePerPiece;
  const discountAmount = (total * discount) / 100;
  const finalPrice = total - discountAmount;

  return (
    <section className="w-full py-16 bg-[#fff7fb]">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Bulk Order Price Calculator
          </h2>
          <p className="text-gray-500 mt-2">
            Get instant wholesale pricing for your order
          </p>
        </div>

        {/* Card */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-pink-100">

          {/* Quantity */}
          <div className="mb-6">
            <label className="text-gray-700 font-medium">
              Select Quantity
            </label>

            <input
              type="range"
              min="1"
              max="200"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-full mt-3 accent-pink-400"
            />

            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>1</span>
              <span className="font-semibold text-pink-500">
                {qty} pcs
              </span>
              <span>200</span>
            </div>
          </div>

          {/* Price Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-pink-50 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">Price / Piece</p>
              <h3 className="text-lg font-bold">₹{pricePerPiece}</h3>
            </div>

            <div className="bg-pink-50 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">Discount</p>
              <h3 className="text-lg font-bold">{discount}%</h3>
            </div>

            <div className="bg-pink-50 p-4 rounded-xl">
              <p className="text-gray-500 text-sm">You Save</p>
              <h3 className="text-lg font-bold text-green-600">
                ₹{discountAmount}
              </h3>
            </div>
          </div>

          {/* Final Price */}
          <div className="mt-8 text-center bg-gradient-to-r from-pink-100 to-pink-50 py-6 rounded-xl">
            <p className="text-gray-600">Final Price</p>
            <h1 className="text-3xl font-bold text-gray-800">
              ₹{finalPrice}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}