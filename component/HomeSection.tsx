"use client";
import Link from "next/link";

export default function HomeSection() {
  return (
    <section className="bg-[#0D0D0D] text-white py-16 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Side - Text Content */}
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl font-bold">
            Unique <span className="text-[#FF9F0D]">3D Frames</span> & Wall Art
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Give your home and office walls a fresh modern look with our exclusive 3D frames and wall art. With high-quality materials and premium finishing, we provide you with a unique décor solution.
          </p>
          <ul className="list-disc list-inside text-gray-300">
            <li>Handmade & Premium Quality Frames</li>
            <li>Custom Designs Available</li>
            <li>Durable & Long-lasting</li>
          </ul>
          <Link href="#products">
            <button className="mt-4 bg-[#FF9F0D] hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold w-fit transition-colors">
              Explore More
            </button>
          </Link>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center">
          <img
            src="/frame.jpeg"
            alt="3D Frame Wall Art"
            className="rounded-xl shadow-lg w-[90%] md:w-[80%]"
          />
        </div>
      </div>
    </section>
  );
}
