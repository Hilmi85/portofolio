import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/footer";

function App() {
    return (
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px] md:w-[calc(100%-48px)]">
            <Navbar />

            <main>
                <Hero />
                <About />
                <Projects />
                <Experience />
                <Skills />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;