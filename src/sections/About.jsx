export default function About() {
  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="bg-[#FFD700] px-4 rounded-xl">Astratto</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We are a creative design agency that transforms ideas into extraordinary visual experiences.
            Our passion for innovation and attention to detail brings brands to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
            <p className="text-gray-600 mb-6">
              To create magical design solutions that not only meet our clients' needs but exceed their expectations.
              We believe in the power of creativity to transform businesses and connect with audiences.
            </p>
            <h3 className="text-2xl font-bold mb-6">Our Vision</h3>
            <p className="text-gray-600">
              To be the leading creative agency that sets new standards in design excellence,
              pushing the boundaries of what's possible in visual communication.
            </p>
          </div>

          <div className="bg-gray-50 rounded-3xl p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#7B2CFE] rounded-full flex items-center justify-center text-white">
                  ✦
                </div>
                <div>
                  <h4 className="font-bold">Creative Excellence</h4>
                  <p className="text-gray-600 text-sm">Award-winning design solutions</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center text-white">
                  ✦
                </div>
                <div>
                  <h4 className="font-bold">Innovation First</h4>
                  <p className="text-gray-600 text-sm">Cutting-edge design techniques</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#E0FF00] rounded-full flex items-center justify-center text-black">
                  ✦
                </div>
                <div>
                  <h4 className="font-bold">Client Focused</h4>
                  <p className="text-gray-600 text-sm">Your success is our priority</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
