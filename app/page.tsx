import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import Logos from "@/components/Logos";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Integrations from "@/components/Integrations";
import Steps from "@/components/Steps";
import Pricing from "@/components/Pricing";
import CustomBanner from "@/components/CustomBanner";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Credit from "@/components/Credit";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Bento />
        <Logos />
        <Stats />
        <Features />
        <Integrations />
        <Steps />
        <Pricing />
        <CustomBanner />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <Credit />
    </>
  );
}
