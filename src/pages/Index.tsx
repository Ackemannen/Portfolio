import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

const Index = () => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <Navigation />
    <main id="main">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
    <footer className="page text-sm text-muted-foreground">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t py-10">
        <p>© {new Date().getFullYear()} Axel Jansson Åhlén</p>
        <a href="#hero" className="link">
          Back to top
        </a>
      </div>
    </footer>
  </>
);

export default Index;
