import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import Logos from "@/components/Logos";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Bento />
        <Logos />
      </main>
    </>
  );
}
