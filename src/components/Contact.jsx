import React from "react";
function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-slate-900">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">Contact Me</h2>
        <p className="text-slate-300 max-w-2xl mx-auto leading-7">
          I am open to internships, freelance work, and collaboration
          opportunities. Feel free to reach out to me.
        </p>

        <div className="mt-10 space-y-4 text-lg">
          <p>
            Email:{" "}
            <a
              href="mailto:yourmail@example.com"
              className="text-cyan-400 hover:underline"
            >
              Shaan.3640@gmail.com
            </a>
          </p>
          <p>
            LinkedIn:{" "}
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline"
            >
              www.linkedin.com/in/shaan-ahmad-0b0b28233
            </a>
          </p>
          <p>
            GitHub:{" "}
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline"
            >
              github.com/Shaannnnzz
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;