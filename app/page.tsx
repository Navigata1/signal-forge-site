import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import UseCases from "./components/UseCases";
import SignalFeed from "./components/SignalFeed";
import EarlyAccess from "./components/EarlyAccess";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navigation />
      <Hero />
      <Features />
      <HowItWorks />
      <UseCases />
      <SignalFeed />
      <EarlyAccess />
      <Footer />
    </main>
  );
}
