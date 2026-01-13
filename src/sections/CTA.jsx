export default function CTA() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto bg-white rounded-[60px] p-16 text-center relative overflow-hidden border border-gray-100">
        <span className="text-orange-400 text-2xl">✦ ✦</span>
        <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
          Embark on a Transformative Journey <br />
          Shaping <span className="bg-[#FFD700] px-4 rounded-xl">Your Brand's Destiny</span> Through Our <br />
          Dedicated Partnership
        </h2>
        
        <p className="mt-8 text-gray-500 max-w-lg mx-auto">
          Join us on a transformative journey to shape your brand's destiny through our dedicated partnership, crafting a narrative that resonates.
        </p>

        {/* Floating Badge (Simplified) */}
        <div className="mt-12 inline-block relative">
           <div className="w-24 h-24 bg-[#7B2CFE] rounded-full flex items-center justify-center text-white text-[10px] font-bold animate-spin-slow cursor-pointer">
             LET'S GET STARTED • 
           </div>
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white text-xl">
            ✦
           </div>
        </div>
      </div>
    </section>
  );
}