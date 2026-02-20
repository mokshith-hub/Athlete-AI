import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { TechStack } from "./components/TechStack";
import { Team } from "./components/Team";
import { DemoVideo } from "./components/DemoVideo";
import { Testimonials } from "./components/Testimonials";
import { Stats } from "./components/Stats";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <TechStack />
        <Team />
        <DemoVideo />
        <Testimonials />
        <Stats />
        <CTA />
        <Footer />
      </main>
    </>
  );
}

export default App;
