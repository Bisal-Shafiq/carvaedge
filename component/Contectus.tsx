"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // EmailJS ya Formspree use karna hoga
    alert("Your query has been sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact bg-black text-white py-12">
      <h1 className="text-3xl font-bold text-center text-orange-500 mb-8">Contact Us</h1>

      <div className="contactContainer max-w-5xl mx-auto flex flex-col md:flex-row gap-8 px-6">
        
        {/* Left Image */}
        <div className="flex-1">
          <img src="/contactus.png" alt="Contact" className="rounded-lg shadow-lg" />
        </div>

        {/* Right Info + Form */}
        <div className="flex-1 space-y-6">
          <div className="contactInfo">
            <h2 className="text-2xl font-semibold">Carva Edge</h2>
            <p>Email: <span className="text-orange-500">carvaedge@gmail.com</span></p>
            <p>Phone: <span className="text-orange-500">0337-3154596</span></p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-900 text-white border border-gray-700 focus:border-orange-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-900 text-white border border-gray-700 focus:border-orange-500"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full p-3 rounded bg-gray-900 text-white border border-gray-700 focus:border-orange-500"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded text-black font-semibold w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
