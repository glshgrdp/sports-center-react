import { useEffect, useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import JoinButton from "./JoinButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="navbar" className={scrolled ? "scrolled" : ""}>
      <nav className="container">
        <Logo />
        <ul className="nav-links">
          <NavLinks />
          <JoinButton />
        </ul>
      </nav>
    </header>
  );
}