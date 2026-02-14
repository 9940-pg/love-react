import { useState, useEffect } from "react";
import Hero from "./Hero/Hero";
import Countdown from "./Countdown/Countdown";
import Slideshow from "./Slideshow/Slideshow";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("hero");
  const [isLandscape, setIsLandscape] = useState(true);

  useEffect(() => {
    const checkOrientation = () => {
      if (window.innerWidth < 768) {
        setIsLandscape(window.innerWidth > window.innerHeight);
      } else {
        setIsLandscape(true); // Desktop always allowed
      }
    };

    checkOrientation();
    window.addEventListener("resize", checkOrientation);

    return () => window.removeEventListener("resize", checkOrientation);
  }, []);

  // 📱 Show rotate screen on mobile portrait
  if (!isLandscape) {
    return (
      <div className="rotateScreen">
        <div className="rotateIcon">📱</div>
        <h2>Please rotate your phone</h2>
      </div>
    );
  }

  return (
    <>
      {screen === "hero" && (
        <Hero onStart={() => setScreen("countdown")} />
      )}

      {screen === "countdown" && (
        <Countdown onEnd={() => setScreen("slide")} />
      )}

      {screen === "slide" && <Slideshow />}
    </>
  );
}
