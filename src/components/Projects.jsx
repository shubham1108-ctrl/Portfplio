import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-800 text-white py-20 px-8"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-blue-500 rounded-2xl p-6 hover:scale-105 transition duration-300"
          >
            {project.featured && (
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
                Featured Project
              </span>
            )}
            {project.badge && (
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
                {project.badge}
              </span>
            )}

            <h3 className="text-2xl font-semibold text-blue-400 mt-4">
              {project.title}
            </h3>

            <p className="text-gray-400 mt-3">
              {project.tech}
            </p>

            <p className="text-gray-300 mt-4">
              {project.description}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-6 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              View Code
            </a>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;