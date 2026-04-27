import React from "react";
const skillData = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  Backend: ["Node.js", "Express.js", "REST API"],
  Database: ["MongoDB", "MySQL"],
  Languages: ["C++", "Java", "JavaScript"],
  Tools: ["Git", "GitHub", "VS Code"],
};

function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">Skills</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillData).map(([category, skills]) => (
            <div
              key={category}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-4">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 text-slate-200 px-4 py-2 rounded-full text-sm hover:bg-cyan-500 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;