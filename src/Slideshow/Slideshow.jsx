import { useRef, useState, useEffect, useMemo } from "react";
import "./Slideshow.css";
import ProposalPage from "../Proposal/ProposalPage";

export default function Slideshow() {
  const audioRef = useRef(null);
  const rollRef = useRef(null);

  const [showProposal, setShowProposal] = useState(false);
  const [typedTexts, setTypedTexts] = useState({});

  const slides = [
    { type: "img", content: "/love.jpeg" },
    { type: "msg", content: "From the moment you came into my life… everything changed " },

    { type: "img", content: "/love2.jpeg" },
    { type: "msg", content: "You didn’t just become my love… you became my peace " },

    { type: "img", content: "/love3.jpeg" },
    { type: "msg", content: "Every smile of yours feels like home to my heart " },

    { type: "img", content: "/love4.jpeg" },
    { type: "msg", content: "With you, even ordinary days feel magical " },

    { type: "img", content: "/love5.jpeg" },
    { type: "msg", content: "I don’t just love you… I choose you, every single day " },

    { type: "img", content: "/love6.jpeg" },
    { type: "msg", content: "And now… I have just one question that lives in my heart forever " },
  ];

  // 💖 Generate hearts ONLY once
  const hearts = useMemo(() => {
    return [...Array(35)].map(() => ({
      left: Math.random() * 100 + "%",
      size: Math.random() * 20 + 15 + "px",
      duration: Math.random() * 6 + 6 + "s",
      delay: Math.random() * 5 + "s",
    }));
  }, []);

  // Scroll animation
  useEffect(() => {
    const rollElement = rollRef.current;
    if (!rollElement) return;

    setTimeout(() => {
      const totalHeight = rollElement.scrollHeight;
      const duration = totalHeight / 150;

      rollElement.style.transition = `transform ${duration}s linear`;
      rollElement.style.transform = `translateY(-${totalHeight}px)`;

      setTimeout(() => {
        setShowProposal(true);
      }, duration * 1000 + 500);
    }, 300);
  }, []);

  // Serial Typing animation
  useEffect(() => {
    let currentIndex = 0;

    const typeNext = () => {
      if (currentIndex >= slides.length) return;

      if (slides[currentIndex].type !== "msg") {
        currentIndex++;
        typeNext();
        return;
      }

      const text = slides[currentIndex].content;
      let i = 0;

      const interval = setInterval(() => {
        setTypedTexts((prev) => ({
          ...prev,
          [currentIndex]: text.slice(0, i + 1),
        }));

        i++;

        if (i === text.length) {
          clearInterval(interval);
          currentIndex++;
          setTimeout(typeNext, 500);
        }
      }, 35);
    };

    typeNext();
  }, []);

  if (showProposal) {
    return <ProposalPage />;
  }

  return (
    <div className="slidePage">
      <audio ref={audioRef} src="/love.mp3" autoPlay loop />

      {/* 💕 Stable Floating Hearts */}
      <div className="floatingHearts">
        {hearts.map((heart, i) => (
          <span
            key={i}
            style={{
              "--left": heart.left,
              "--size": heart.size,
              "--duration": heart.duration,
              "--delay": heart.delay,
            }}
          ></span>
        ))}
      </div>

      <div className="creditsContainer">
        <div ref={rollRef} className="creditsRoll">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`creditItem ${
                i % 2 === 0 ? "zig-left" : "zig-right"
              }`}
            >
              {slide.type === "img" ? (
                <img src={slide.content} alt="" />
              ) : (
                <p className="typingText">
                  {typedTexts[i] || ""}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
