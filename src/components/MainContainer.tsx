import Certifications from "./Certifications";
import Contact from "./Contact";
import Experience from "./Experience";
import Facts from "./Facts";
import Featured from "./Featured";
import Footprint from "./Footprint";
import Hero from "./Hero";
import Motion from "./Motion";
import Navbar from "./Navbar";
import OpenSource from "./OpenSource";
import Projects from "./Projects";
import TechStack from "./TechStack";
import Terminal from "./Terminal";
import Writing from "./Writing";
import "./styles/site.css";

/**
 * Page order, chosen for a recruiter's first minute: who and what (hero),
 * proof in numbers, the lead project, the rest of the work, open source,
 * certificates, experience, the stack, the live security demo, writing,
 * contact.
 */
const MainContainer = () => (
  <div className="container-main">
    <Motion />
    <a className="skip-link" href="#about">Skip to content</a>
    <Navbar />
    <Terminal />
    <div className="page">
      <Hero />
      <Facts />
      <Featured />
      <Projects />
      <OpenSource />
      <Certifications />
      <Experience />
      <TechStack />
      <Footprint />
      <Writing />
      <Contact />
    </div>
  </div>
);

export default MainContainer;
