import { useState } from "react";
import "./Hero.css";


export default function Hero({ onStart }) {
  const [hide, setHide] = useState(false);

  const startSequence = () => {
    setHide(true);

    setTimeout(() => {
      onStart();
    }, 1000);
  };

  return (
    <div className="hero">

      <div className={`cat ${hide ? "hideCat" : ""}`}>
        <div className="ears">
          <span></span>
          <span></span>
        </div>

        <div className="face">
          <div className="eyes">
            <span></span>
            <span></span>
          </div>

          <div className="nose"></div>
          <div className="mouth"></div>

          <div className="cheeks">
            <span></span>
            <span></span>
          </div>

          <div className="whiskers left"></div>
          <div className="whiskers right"></div>
        </div>
      </div>

     <button
  className={`touchBtn ${hide ? "hideCat" : ""}`}
  onClick={startSequence}
>
  Touch Me 
</button>


    </div>
  );
}
