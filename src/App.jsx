import Navbar from "./components/layout/Navbar/Navbar";
import HeroSection from "./sections/Hero/HeroSection";
import Stats from "./components/Stats/Stats";

import Trainers from "./components/Trainers/Trainers";
import Purchase from "./components/Purchase/Purchase";
import Review from "./components/Review/Review";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Stats />

      <Trainers />
      <Purchase />
      <Review />
      <Contact />
      <Footer />
    </>
  );
}