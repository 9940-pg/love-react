import { useEffect, useRef, useState } from "react";
import "./Countdown.css";

export default function Countdown({ onEnd }) {
  const [text, setText] = useState("3");
  const [flash, setFlash] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const beatRef = useRef(null);
  const boomRef = useRef(null);

  useEffect(() => {
    const sequence = ["3", "2", "1", "LET'S GO"];
    let i = 0;

    beatRef.current.play();

    const interval = setInterval(() => {
      i++;

      /* FINAL STEP */
      if (i === sequence.length) {
        clearInterval(interval);

        const finalText = sequence[i - 1];

        // boom sound instant
        boomRef.current.currentTime = 0;
        boomRef.current.play();

        // reset flash
        setFlash(false);

        // sync frame render
        requestAnimationFrame(() => {
          setText(finalText);
          setFlash(true);
        });

        // text fade after hold
        setTimeout(() => {
          setFadeOut(true);
        }, 1200);

        // slideshow start after fade
        setTimeout(onEnd, 2400);

        return;
      }

      // normal numbers
      setText(sequence[i]);

      beatRef.current.currentTime = 0;
      beatRef.current.play();

    }, 1300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`countdownScreen ${text === "LET'S GO" ? "shake" : ""}`}>


      <audio ref={beatRef} src="/heartbeat.mp3" />
      <audio ref={boomRef} src="/boom.mp3" />

      {flash && <div className="flash" />}

      <h1 className={`count cinematic ${fadeOut ? "fadeOut" : ""}`}>
        {text}
      </h1>

    </div>
  );
}
