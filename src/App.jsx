
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { Navigate, Route, Routes } from "react-router-dom";

import Profile from "./pages/profile";
import Projects from "./pages/projects";
import Skills from "./pages/skills";
import Contact from "./pages/contact";

import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/profile" replace />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/profile" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
