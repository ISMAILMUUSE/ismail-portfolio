import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import CV from "./pages/CV";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Hobbies from "./pages/Hobbies";

const App: React.FC = () => {
  return (
    <Router>
      <div className="bg-gray-100 text-gray-900 min-h-screen flex flex-col">
        {/* Header Navigation */}
        <Header />

        {/* Main Content */}
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/hobbies" element={<Hobbies />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-black text-white text-center py-4">
          <p>© 2025 Ismail Abdinur. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
