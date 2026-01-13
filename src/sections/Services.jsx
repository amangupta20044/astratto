import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const services = [
    {
      title: "Brand Identity",
      description: "Crafting unique visual identities that tell your brand's story and connect with your audience on a deeper level.",
      isPrimary: true
    },
    {
      title: "Digital Design",
      description: "Creating stunning digital experiences that engage users and drive results across all platforms.",
      isPrimary: false
    },
    {
      title: "Motion Graphics",
      description: "Bringing ideas to life through captivating animations and motion design that capture attention.",
      isPrimary: false
    },
    {
      title: "3D Animation",
      description: "Immersive 3D animations that add depth and dimension to your visual storytelling.",
      isPrimary: true
    }
  ];

  return (
    <section className="px-6 py-20 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="bg-[#7B2CFE] px-4 rounded-xl text-white">Services</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We offer comprehensive design solutions that transform your vision into reality.
            From concept to execution, we handle every aspect of your creative needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              isPrimary={service.isPrimary}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
