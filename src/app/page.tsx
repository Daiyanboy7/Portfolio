import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Services from "@/components/sections/services";
import Testimonials from "@/components/sections/testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background selection:bg-primary/20">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
