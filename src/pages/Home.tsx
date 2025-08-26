import React from "react";

const Home: React.FC = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-20 bg-gray-50">
      <div className="text-center md:text-left md:w-1/2">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Hi, I'm Ismail Abdinur
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Passionate developer creating beautiful and functional web
          experiences.
        </p>
        <a
          href="/projects"
          className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
        >
          View Projects
        </a>
      </div>
    </section>
  );
};

export default Home;
