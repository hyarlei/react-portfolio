import About from "./components/About";
import Career from "./components/Career";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Portfolio from "./components/Portfolio";
import SEO from "./components/SEO";

function App() {
  return (
    <div className="min-h-screen">
      <SEO />
      <NavBar />
      <Home />
      <About />
      <Career />
      <Experience />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
