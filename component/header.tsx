"use client";
import Link from "next/link";
import Image from "next/image";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-black border-b border-orange-500 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.jpg"
            alt="3D Frames Logo"
            width={65}
            height={65}
            className="object-cover rounded-full border-2 border-orange-500"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex flex-1 justify-center space-x-8 text-lg font-medium">
          <Link href="/" className="text-gray-300 hover:text-orange-500 transition">
            Home
          </Link>
          <Link href="#products" className="text-gray-300 hover:text-orange-500 transition">
            Products
          </Link>
          <Link href="#about" className="text-gray-300 hover:text-orange-500 transition">
            About
          </Link>
          <Link href="#contact" className="text-gray-300 hover:text-orange-500 transition">
            Contact
          </Link>
        </nav>

        {/* Desktop Cart & Hamburger for small screens */}
        <div className="flex items-center space-x-4">
          {/* Desktop Cart */}
          <FaShoppingCart className="hidden md:block text-2xl text-orange-500 cursor-pointer hover:scale-110 transition" />

          {/* Hamburger */}
          <div className="md:hidden text-2xl text-orange-500 cursor-pointer" onClick={toggleMenu}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-black px-6 pb-4 space-y-3">
          <Link href="/" className="block text-gray-300 hover:text-orange-500 transition" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="#products" className="block text-gray-300 hover:text-orange-500 transition" onClick={() => setIsOpen(false)}>
            Products
          </Link>
          <Link href="#about" className="block text-gray-300 hover:text-orange-500 transition" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="#contact" className="block text-gray-300 hover:text-orange-500 transition" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
          {/* Mobile Cart */}
          <div className="pt-2 border-t border-gray-700">
            <FaShoppingCart className="text-2xl text-orange-500 cursor-pointer hover:scale-110 transition" />
          </div>
        </nav>
      )}
    </header>
  );
}
