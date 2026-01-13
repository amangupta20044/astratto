import ProjectCard from "../components/ProjectCard";
import lighthouseImg from "../assets/lighthouse.svg";
import snowscapeImg from "../assets/snowscape.svg";
import navigationImg from "../assets/navigation.svg";
import nocturnalImg from "../assets/nocturnal.svg";


export default function Projects() {
  const projectData = [
    {
      title: "The Lighthouse",
      category: "2D Animation",
      description: "Adding a new dimension to projects through thoughtfully designed 2D animations",
      imageColor: "bg-blue-100",
      image: lighthouseImg
    },
    {
      title: "Snowscape Haven",
      category: "Visual Identity",
      description: "Crafting a visual identity that mirrors the serenity and allure of a winter sanctuary",
      imageColor: "bg-purple-100",
      image: snowscapeImg
    },
    {
      title: "Navigating Possibilities",
      category: "Motion Graphics",
      description: "Motion graphics breathe life into the project, blending direction and creativity",
      imageColor: "bg-indigo-900",
      image: navigationImg
    },
    {
      title: "Nocturnal Symphony",
      category: "3D Animation",
      description: "Through 3D artistry, we orchestrate an animated ode to the evening, a dance of shadows",
      imageColor: "bg-purple-900",
      image: nocturnalImg
    }
  ];

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-5xl font-bold mb-4">Recent Projects</h2>
        </div>
        <p className="max-w-xs text-gray-400 text-sm text-right">
          Step into the world of our most recent projects, a showcase of our unwavering commitment to progressive design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
        {projectData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}