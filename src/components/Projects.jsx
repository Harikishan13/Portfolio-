import React from "react";
import ecommerceImg from "../assets/ecommerceImg.png";
import portfolioImg from "../assets/portfolioImg.png";
import foodImg from "../assets/foodImg.png";

const projects = [
  {
    title: "Ecommerce Website",
    tech: "React.js, Node.js, MongoDB",
    link: "#",
    bg: ecommerceImg
  },
  {
    title: "Portfolio Website",
    tech: "React.js",
    link: "#",
    bg: portfolioImg
  },
  {
    title: "Online Food Website",
    tech: "HTML, CSS, JavaScript",
    link: "#",
    bg: foodImg
  }
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center py-24"
      style={{
        backgroundImage: "linear-gradient(90deg, #1E3A8A, #9333EA)",
      }}
    >
      <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-2">
        My <span className="text-purple-300">Projects</span>
      </h1>

      <div className="max-w-5xl md:max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 p-6 md:p-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative w-[300px] h-[300px] md:w-[340px] md:h-[450px] rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-3 hover:shadow-[0_0_25px_rgba(147,51,234,0.7)] transition duration-300"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${project.bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="p-8 flex flex-col justify-between h-full text-center text-white">
              <div>
                <h2 className="text-2xl font-bold mb-3">{project.title}</h2>
                <p className="text-sm opacity-90 mb-6">{project.tech}</p>
              </div>
              <button
                className="mt-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-xl font-medium hover:opacity-90 transition"
                onClick={() => window.open(project.link, "_blank")}
              >
                View Project
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
