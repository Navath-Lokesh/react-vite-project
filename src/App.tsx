import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { TrustBar } from "./sections/TrustBar";
import { ServiceCards } from "./sections/ServiceCards";
import { GrowthServices } from "./sections/GrowthServices";
import { Discoverability } from "./sections/Discoverability";
import { BuyerJourney } from "./sections/BuyerJourney";
import { ProblemSolution } from "./sections/ProblemSolution";
import { Testimonials } from "./sections/Testimonials";
import { Footer } from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <ServiceCards />
        <GrowthServices />
        <Discoverability />
        <BuyerJourney />
        <ProblemSolution />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
