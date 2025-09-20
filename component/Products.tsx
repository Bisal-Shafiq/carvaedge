"use client";
import { useState } from "react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Thar Mahindra Poster",
    sizes: ["Small (8x12)", "Medium (12x16)", "Large (16x24)"],
    image: "/thar.jpeg",
  },
  {
    id: 2,
    name: "Bugatti Poster",
    sizes: ["Small (8x12)", "Medium (12x16)", "Large (16x24)"],
    image: "/bugatti.jpeg",
  },
  {
    id: 3,
    name: "Formula 1 Poster",
    sizes: ["Small (8x12)", "Medium (12x16)", "Large (16x24)"],
    image: "/formula.jpeg",
  },

  { id: 4, name: "Hotwheels Edition", size: "5x7", image: "/hotweels1.jpeg" },
  { id: 5, name: "Hotwheels T-Rex", size: "6x8", image: "/hotweels2.jpeg" },
  { id: 6, name: "HotWheels Smoke Box Frame", size: "8x12", image: "/framee.jpeg" },

  { id: 7, name: "Yellow Car Key Chain", image: "/yellow.jpeg" },
  { id: 8, name: "Blue Car Key Chain", image: "/blue.jpeg" },
  { id: 9, name: "Orange Car Key Chain", image: "/orange.jpeg" },
];

export default function Products() {
  const [visible, setVisible] = useState(3);
  const [selectedSize, setSelectedSize] = useState("Medium (12x16)");

  const showMore = () => {
    setVisible((prev) => prev + 3);
  };

  return (
    <section id="products" className="py-16 bg-[#0D0D0D] text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-10">
          Our Products
        </h2>

        {/* Product Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {products.slice(0, visible).map((product) => (
            <div
              key={product.id}
              className="bg-black border border-orange-500 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition"
            >
              {/* Image with Padding */}
              <div className="p-3">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={250}
                  className="w-full h-56 object-cover rounded-md"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-xl font-semibold">{product.name}</h3>

                {/* Size Handling */}
                {product.sizes ? (
                  <div className="mt-3">
                    <label className="block text-orange-400 font-medium mb-1">
                      Select Size:
                    </label>
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="bg-black border border-orange-500 rounded px-3 py-2 text-white"
                    >
                      {product.sizes.map((size, index) => (
                        <option key={index} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : product.size ? (
                  <p className="text-orange-400 mt-2">Size: {product.size}</p>
                ) : null}

                <button className="mt-4 bg-orange-500 text-black px-4 py-2 rounded hover:bg-orange-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visible < products.length && (
          <button
            onClick={showMore}
            className="mt-10 bg-orange-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Load More Products
          </button>
        )}
      </div>
    </section>
  );
}
