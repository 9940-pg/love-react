import { useState, useEffect, useRef } from "react";
import "./Proposal.css";

export default function ProposalPage() {
  const [yesClicked, setYesClicked] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typedSubText, setTypedSubText] = useState("");
  const [showHearts, setShowHearts] = useState(false);
  const [showBigHeart, setShowBigHeart] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [startTyping, setStartTyping] = useState(false);

  const audioRef = useRef(null);

  const fullText = "Thank you for saying YES, my love ";
  const fullSubText =
    "I feel truly blessed and lucky to have you in my life.\nYou are my happiness, my peace, my forever.\nI promise to love you more every single day.";

  const moveNoButton = (e) => {
    const button = e.target;
    const maxX = 120;
    const maxY = 80;

    const randomX = Math.floor(Math.random() * maxX * 2) - maxX;
    const randomY = Math.floor(Math.random() * maxY * 2) - maxY;

    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
  };

  const handleYesClick = () => {
    setYesClicked(true);
    setShowBigHeart(true);

    // 💖 Big heart
    setTimeout(() => {
      setShowBigHeart(false);
      setShowParticles(true);
    }, 1200);

    // 💥 Explosion → Start typing
    setTimeout(() => {
      setShowParticles(false);
      setStartTyping(true);

      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    }, 1800);
  };

  // ⌨ Typing effect
  useEffect(() => {
    if (!startTyping) return;

    let index = 0;

    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);

        let subIndex = 0;
        const subInterval = setInterval(() => {
          if (subIndex < fullSubText.length) {
            setTypedSubText(fullSubText.slice(0, subIndex + 1));
            subIndex++;
          } else {
            clearInterval(subInterval);
            setTimeout(() => setShowHearts(true), 500);
          }
        }, 35);
      }
    }, 45);

    return () => clearInterval(typingInterval);
  }, [startTyping]);

  // 🔄 AUTO RETURN TO INTRO PAGE
  useEffect(() => {
    if (!showHearts) return;

    const timer = setTimeout(() => {
      window.location.reload(); // Reload = back to intro
    }, 8000); // 8 seconds after floating hearts

    return () => clearTimeout(timer);
  }, [showHearts]);

  return (
    <div className={`proposalPage ${yesClicked ? "success" : ""}`}>
      <audio ref={audioRef} src="/love.mp3" loop />

      {/* BIG HEART */}
      {showBigHeart && (
        <div className="bigHeartWrapper">
          <div className="bigHeart"></div>
        </div>
      )}

      {/* PARTICLES */}
      {showParticles && (
        <div className="heartParticles">
          {[...Array(30)].map((_, i) => {
            const angle = Math.random() * 2 * Math.PI;
            const distance = 150 + Math.random() * 80;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            return (
              <span
                key={i}
                style={{
                  "--x": `${x}px`,
                  "--y": `${y}px`
                }}
              ></span>
            );
          })}
        </div>
      )}

      {/* FLOATING HEARTS */}
      {showHearts && (
        <div className="floatingHearts">
          {[...Array(25)].map((_, i) => (
            <span
              key={i}
              style={{
                "--left": Math.random() * 100 + "%",
                "--size": Math.random() * 20 + 10 + "px",
                "--duration": Math.random() * 5 + 5 + "s",
                "--delay": Math.random() * 5 + "s"
              }}
            />
          ))}
        </div>
      )}

      {!yesClicked ? (
        <>
          <h1 className="popText">Will you marry me?</h1>

          <div className="buttons">
            <button className="touchBtn yesBtn" onClick={handleYesClick}>
              YES
            </button>

            <button
              className="touchBtn noBtn"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
            >
              NO
            </button>
          </div>
        </>
      ) : (
        startTyping && (
          <>
            <h1 className="popText">{typedText}</h1>

            <h2 className="subText">
              {typedSubText.split("\n").map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </h2>
          </>
        )
      )}
    </div>
  );
}
