import { useEffect } from "react";
import "./Loadingscreen.css";

function Loadingscreen({ onFinish }) {

  const text = "GOVINTH V QUINTIN'S LINKVAULT";

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="loading-screen">
      <div className="loading-content">

        <h1>
          {Array.from(text).map((letter, index) => (
            <span
              key={index}
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>

        <p>MY PERSONAL DIGITAL ARCHIVE</p>

        <div className="loading-line"></div>

      </div>

    </div>
  );
}

export default Loadingscreen;