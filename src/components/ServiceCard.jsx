export default function ServiceCard({ title, description, isPrimary }) {
  return (
    <div className={`p-8 rounded-[40px] border border-gray-100 shadow-sm transition-transform hover:scale-105 
      ${isPrimary ? 'bg-[#7B2CFE] text-white' : 'bg-white text-black'}`}>
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-2xl font-semibold max-w-37.5">{title}</h3>
        <div className={`w-10 h-10 rounded-full border flex items-center justify-center 
          ${isPrimary ? 'border-white' : 'border-black'}`}>
          ↗
        </div>
      </div>
      <p className={`text-sm mb-8 ${isPrimary ? 'text-purple-100' : 'text-gray-500'}`}>
        {description}
      </p>
      <div className="h-48 bg-gray-200 rounded-3xl overflow-hidden">
        {/* Replace with your 3D/Illustration images */}
        <div className="w-full h-full bg-linear-to-br from-purple-400 to-pink-300 opacity-50"></div>
      </div>
    </div>
  );
}