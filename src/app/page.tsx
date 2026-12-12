import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Platforms from "@/components/Platforms";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Screens from "@/components/Screens";
import HowItWorks from "@/components/HowItWorks";
import Builds from "@/components/Builds";
import Changelog from "@/components/Changelog";
import Ratings from "@/components/Ratings";
import Footer, { CTA } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Platforms />
        <Stats />
        <Features />
        <Screens />
        <HowItWorks />
        <Builds />
        <Changelog />
        <Ratings />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
