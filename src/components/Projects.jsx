import React from "react";
const projects = [
  {
    title: "Online Placement Portal",
    tech: "MERN Stack",
    description:
      "A web-based student-company recruitment portal where students can create profiles, companies can post jobs, and users can apply for opportunities.",
    github: "https://github.com/yourusername/placement-portal",
  },
  {
    title: "Travel Website",
    tech: "HTML, CSS, JavaScript",
    description:
      "A responsive travel website with modern UI design, attractive sections, and smooth user experience.",
    github: "https://github.com/Shaannnnzz/Travel_website.git",
  },
  {
    title: "Portfolio Website",
    tech: "React, Tailwind CSS",
    description:
      "A personal developer portfolio website to showcase skills, projects, education, and contact details.",
    github: "https://github.com/yourusername/portfolio",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-cyan-400 text-sm mb-3">{project.tech}</p>
              <p className="text-slate-300 leading-7 mb-5">
                {project.description}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-cyan-400 hover:text-cyan-300 font-medium"
              >
                GitHub Link →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;