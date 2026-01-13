export default function ProjectCard({ title, category, description, imageColor, image }) {
  return (
    <div className="group cursor-pointer">
      <div className={`relative aspect-square rounded-[40px] overflow-hidden mb-6 ${imageColor}`}>
        {/* Actual Image */}
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        )}

        {/* Category Tag */}
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-semibold shadow-sm">
          {category}
        </div>

        {/* Arrow Button */}
        <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-xl">↗</span>
        </div>

        {/* Placeholder for when no image is provided */}
        {!image && (
          <div className="w-full h-full flex items-center justify-center text-white/20 text-6xl">
             ✧
          </div>
        )}
      </div>

      <h3 className="text-2xl font-bold text-[#7B2CFE] mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
        {description}
      </p>
    </div>
  );
}