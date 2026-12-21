
import Navbar from "./components/navbar";
import Footer from "./components/footer";

import Profile from "./pages/profile";
import Projects from "./pages/projects";
import Contact from "./pages/contact";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Profile />
      <Projects />
      <Contact />

      <Footer />
    </>
  );
}

export default App;
