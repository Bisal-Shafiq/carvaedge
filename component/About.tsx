"use client";
import Image from "next/image";

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-[#0D0D0D] text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side (Image) */}
        <div className="relative w-full h-80 md:h-[400px]">
          <Image
            src="/car.jpeg" // 👈 apni image lagao
            alt="About Carvedge"
            fill
            className="object-cover rounded-lg shadow-lg border-2 border-orange-500"
          />
        </div>

        {/* Right Side (Content) */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500 mb-4">About Us</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            At <span className="text-orange-400 font-semibold">Carvedge</span>, 
            we craft premium wall art, posters, and 3D frames that bring your 
            passion for cars and creativity to life. Our mission is to provide 
            unique and stylish decor that transforms your space into something truly personal.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            Every piece is designed with care and precision, combining modern 
            aesthetics with durable quality. Whether you are a car enthusiast 
            or simply love elegant wall art, Carvedge has something special for you.
          </p>
        </div>
      </div>
    </section>
  );
}
