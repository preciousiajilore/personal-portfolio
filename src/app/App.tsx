import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MinecraftWorld } from "./components/MinecraftWorld";
import { MinecraftNav } from "./components/MinecraftNav";
import { MobileNavigation } from "./components/MobileNavigation";
import { Footer } from "./components/brand/Footer";
import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { About } from "./pages/About";
import { Resume } from "./pages/Resume";
import { Contact } from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#87CEEB' }}>
        <MinecraftWorld />
        <div className="hidden md:block">
          <MinecraftNav />
        </div>
        <MobileNavigation />

        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          {/* Footer on all pages */}
          <Footer />
        </div>
      </div>
    </Router>
  );
}
