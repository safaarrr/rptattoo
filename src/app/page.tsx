import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Styles from "@/components/Styles";
import Portfolio from "@/components/Portfolio";
import Owner from "@/components/Owner";
import Reviews from "@/components/Reviews";
import Process from "@/components/Process";
import Booking from "@/components/Booking";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";
import Effects from "@/components/Effects";
import Cursor from "@/components/Cursor";

export default function Page() {
  return (
    <>
      <Intro />
      <Navbar />
      <Hero />
      <About />
      <Styles />
      <Portfolio />
      <Owner />
      <Reviews />
      <Process />
      <Booking />
      <Location />
      <Footer />
      <Overlays />
      <Effects />
      <Cursor />
    </>
  );
}