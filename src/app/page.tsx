import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  SiteFloatingPromoProvider,
  SiteFloatingPromoStack,
} from "@/components/layout/SiteFloatingPromo";
import Hero from "@/components/sections/Hero";
import BestGames from "@/components/sections/BestGames";
import {
  ContentPartOne,
  ContentPartTwo,
  ContentPartThree,
} from "@/components/sections/full-content";
import Testimonials from "@/components/sections/Testimonials";
import About from "@/components/sections/About";
const FAQ = dynamic(() => import("@/components/sections/FAQ"), {
  loading: () => null,
});
export default function Home() {
  return (
    <SiteFloatingPromoProvider>
      <Header />
      <main
        id="main-content"
        className="bg-black pt-[56px] text-white md:pt-[68px]"
      >
        <Hero />
        <BestGames />
        <ContentPartOne />
        <About />
        <ContentPartTwo />
        <ContentPartThree />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <SiteFloatingPromoStack />
    </SiteFloatingPromoProvider>
  );
}
