import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import KineticMarquee from "@/components/portfolio/KineticMarquee";
import Education from "@/components/portfolio/Education";
import Experience from "@/components/portfolio/Experience";
import Fests from "@/components/portfolio/Fests";
import Work from "@/components/portfolio/Work";
import Skills from "@/components/portfolio/SkillsEdu";
import Contact from "@/components/portfolio/Contact";

const Home = () => {
  return (
    <main data-testid="portfolio-root" className="relative">
      <Nav />
      <Hero />
      <KineticMarquee direction="left" speed={50} variant="cream" />
      <Education />
      <Experience />
      <Fests />
      <Work />
      <Skills />
      <Contact />
    </main>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
