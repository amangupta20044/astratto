export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-1">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-gray-100 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl">
          <span className="text-purple-600 text-2xl">✦</span> Astratto
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-purple-600 transition">Services</a>
          <a href="#" className="hover:text-purple-600 transition">Work</a>
          <a href="#" className="hover:text-purple-600 transition">About</a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-6">
          <a href="#" className="hidden sm:block text-sm font-medium">Careers</a>
          <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-purple-700 transition">
            Contact Us <span className="text-xs">↗</span>
          </button>
        </div>
      </div>
    </nav>
  );
}