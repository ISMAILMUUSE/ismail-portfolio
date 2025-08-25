import React from "react";
import Header from "./components/Header";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app-container">
      <Header />

      {/* Landing Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between px-8 py-20 bg-gray-50">
        <div className="text-center md:text-left md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Hi, I'm Ismail Abdinur
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Passionate developer creating beautiful and functional web
            experiences.
          </p>
          <a
            href="#projects"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
          >
            View Projects
          </a>
        </div>
        {/* <div className="mt-10 md:mt-0 md:w-1/2 flex justify-center">
          <img
            // src="/profile.jpg"
            // alt="Profile"
            className="rounded-full w-64 h-64 border-8 border-purple-500 shadow-2xl"
          />
        </div> */}
      </section>

      {/* Other Sections */}
      <section id="cv" className="py-20 text-center bg-white">
        <h2 className="text-3xl font-bold mb-4">My CV</h2>
        <p className="text-gray-600">Add your CV content here...</p>
      </section>

      <section id="projects" className="py-20 text-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-4">Projects</h2>
        <p className="text-gray-600">Showcase your work here...</p>
      </section>

      <section id="achievements" className="py-20 text-center bg-white">
        <h2 className="text-3xl font-bold mb-4">Achievements</h2>
        <p className="text-gray-600">List your achievements here...</p>
      </section>

      <section id="hobbies" className="py-20 text-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-4">Hobbies</h2>
        <p className="text-gray-600">Talk about your hobbies here...</p>
      </section>
    </div>
  );
};

export default App;
