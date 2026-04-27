import React from "react";
import profile from "../assets/img.jpeg";
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-cyan-400 text-lg mb-3">Hello, I am</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Shaan Ahmad
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-300 mt-4">
            CSE Student | MERN Stack Developer | C++ & DSA Enthusiast
          </h2>
          <p className="text-slate-400 mt-6 leading-7 max-w-xl">
            I am a Computer Science student passionate about web development,
            problem solving, and building real-world projects using the MERN
            stack. I enjoy creating clean, responsive, and user-friendly
            applications.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 px-6 py-3 rounded-lg font-semibold transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full overflow-hidden bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center">
            <img
              src={profile}
              alt="profile"
              className="w-full h-full object-cover"
            />
            </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;