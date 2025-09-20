import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white font-inter relative">
      {/* Orange Line on Top */}
      <div className="h-1 w-full bg-orange-500"></div>

      {/* Main Footer Content */}
      <div className="max-w-[1320px] mx-auto px-[20px] sm:px-[60px] py-12 grid grid-cols-1 md:grid-cols-5 gap-10 text-sm">
        
        {/* Column 1 - Brand / About Us */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-extrabold text-orange-500 mb-6">
            CarvaEdge
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-[280px]">
            Giving your walls a modern touch with high-quality 3D frames 
            and premium wall art.
          </p>
        </div>

        {/* Column 2 - About */}
        <div>
          <h3 className="text-orange-500 font-bold text-lg mb-4">About</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-orange-500">How it works</a></li>
            <li><a href="#" className="hover:text-orange-500">Featured</a></li>
            <li><a href="#" className="hover:text-orange-500">Partnership</a></li>
            <li><a href="#" className="hover:text-orange-500">Business Relation</a></li>
          </ul>
        </div>

        {/* Column 3 - Community */}
        <div>
          <h3 className="text-orange-500 font-bold text-lg mb-4">Community</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-orange-500">Events</a></li>
            <li><a href="#" className="hover:text-orange-500">Blog</a></li>
            <li><a href="#" className="hover:text-orange-500">Podcast</a></li>
            <li><a href="#" className="hover:text-orange-500">Invite a friend</a></li>
          </ul>
        </div>

        {/* Column 4 - Socials (Right Corner) */}
        <div className="md:justify-self-end">
          <h3 className="text-orange-500 font-bold text-lg mb-4">Socials</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2 hover:text-orange-500">
              <FaFacebook /> <a href="http://www.facebook.com/Carvaedge">Facebook</a>
            </li>
            <li className="flex items-center gap-2 hover:text-orange-500">
              <FaInstagram /> <a href="http://www.instagram.com/carvaedge">Instagram</a>
            </li>
            <li className="flex items-center gap-2 hover:text-orange-500">
              <FaTiktok /> <a href="http://www.tiktok.com/@carvaedge">TikTok</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700">
        <div className="max-w-[1320px] mx-auto px-[20px] sm:px-[60px] py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© 2025 CarvaEdge. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-500">Terms & Condition</a>
            <a href="#" className="hover:text-orange-500">Privacy & Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
