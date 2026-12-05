import NavBar from "@/components/navBar";
import Hero from "@/components/hero";
import FilamentInventory from "@/components/filamentInventory";
import HowItWorks from "@/components/howItWorks";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <FilamentInventory />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
