import HeroContent from "./HeroContent";
import HeroButtons from "./HeroButtons";
import HeroText from "./HeroText";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content container">
        <span className="hero-label">POWERFULL</span>
        <HeroText />
        <HeroButtons />
      </div>
    </section>
  );
}