import React from "react";
function About() {
  return (
    <section id="about" className="py-20 px-6 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-8">About Me</h2>
        <div className="bg-slate-800 rounded-2xl p-8 shadow-lg">
          <p className="text-slate-300 leading-8">
            I am currently pursuing B.Tech in Computer Science and Engineering
            and actively building my skills in full stack web development. My
            main focus is on the MERN stack, along with C++, DSA, Java, and
            database management.
          </p>

          <p className="text-slate-300 leading-8 mt-4">
            I enjoy working on practical projects that solve real problems and
            help me grow as a developer. I am currently looking for internship
            and placement opportunities where I can apply my skills and learn in
            a professional environment.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;