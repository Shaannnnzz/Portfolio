import React from "react";
import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-cyan-400">Shaan Ahmad</h1>

        <ul className={`md:flex gap-6 text-sm font-medium ${isMenuOpen ? 'flex flex-col absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800' : 'hidden md:flex'}`}>
          <li><a href="#home" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li><a href="#skills" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
          <li><a href="#education" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>Education</a></li>
          <li><a href="#contact" className="hover:text-cyan-400 transition py-4 px-6 border-b border-slate-800 md:border-b-0 md:py-0 md:px-0" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;