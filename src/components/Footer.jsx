import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#F9F9F9] px-6 pb-12 pt-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Part: Address and Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center py-10 border-t border-gray-200 gap-8">
          
          {/* Address / Location */}
          <div className="flex items-center gap-3">
            <div className="bg-[#7B2CFE] text-white px-4 py-1.5 rounded-full text-xs font-medium">
              Via della Creatività, 23
            </div>
            <div className="bg-purple-100 text-[#7B2CFE] px-4 py-1.5 rounded-full text-xs font-medium">
              20121 Milano
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-gray-400">
            <a href="#" className="hover:text-black transition-colors">
              <span className="text-xl font-bold">𝕏</span> {/* X / Twitter */}
            </a>
            <a href="#" className="hover:text-black transition-colors">
              <span className="text-xl font-bold">in</span> {/* LinkedIn */}
            </a>
            <a href="#" className="hover:text-black transition-colors text-2xl">
               {/* Instagram icon placeholder */}
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex gap-8 text-xs font-medium text-gray-500">
            <a href="#" className="hover:underline">Privacy & Cookie Policy</a>
            <span>Astratto © 2023</span>
          </div>
        </div>

        {/* Bottom Logo Detail (Optional, seen in many modern designs) */}
        <div className="text-center mt-4">
           <p className="text-[10px] text-gray-300 tracking-[0.5em] uppercase">
             Designed with Magic
           </p>
        </div>
      </div>
    </footer>
  );
}