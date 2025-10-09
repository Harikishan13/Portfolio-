import React from "react";

const projects = [
  {
    title: "Ecommerce Website",
    tech: "React.js, Node.js, MongoDB",
    link: "#" 
  },
  {
    title: "Portfolio Website",
    tech: "React.js",
    link: "#"
  },
  {
    title: "Online Food Website",
    tech: "HTML, CSS, JavaScript",
    link: "#"
  }
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
      style={{
        backgroundImage: "linear-gradient(90deg, #1E3A8A, #9333EA)",
      }}
    >
      <h1 className="text-4xl md:text-4xl font-bold text-white mb-12">
        My <span className="text-purple-300">Projects</span>
      </h1>
      <div className='mt-8 max-w-4xl md:max-w-7xl mx-auto p-8 md:p-16 bg-white bg-opacity-20 backdrop-blur-lg shadow-lg border-2 border-purple-500 rounded-2xl text-center 
                   hover:shadow-purple-500/70 transition duration-300'>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10" >
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-xl p-4 md:p-10 transform hover:-translate-y-2 hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-semibold text-gray-800 font-serif">
              {project.title}
            </h2>
            <p className="text-gray-500 py-4 text-sm font-serif">{project.tech}</p>
            <button
              className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-xl font-medium hover:opacity-90 transition"
              onClick={() => window.open(project.link, "_blank")}
            >
              View Project
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Projects;
