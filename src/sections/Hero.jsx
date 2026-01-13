export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 px-6 text-center overflow-hidden bg-[#F9F9F9]">
      {/* Background decorative elements would go here */}
      <div className="max-w-5xl mx-auto">
        <p className="text-gray-500 uppercase tracking-widest text-sm mb-4">Igniting the Spark of Inspiration</p>
        <h1 className="text-6xl md:text-8xl font-bold leading-tight text-[#1A1A1A]">
          Unleash Your <br /> 
          Brand <span className="inline-block bg-[#FFD700] rounded-full px-4 italic text-white">✦</span> with Our <br />
          <span className="bg-[#E0FF00] px-4 rounded-xl">Mágico</span> Design
        </h1>
        <div className="mt-10 flex flex-col items-center">
          <button className="bg-white border-2 border-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-black hover:text-white transition">
            Create Magic <span className="bg-[#7B2CFE] p-1 rounded-full text-white text-xs">✦</span>
          </button>
        </div>
      </div>
    </section>
  );
}