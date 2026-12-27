
"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 25 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${((i * 7) % 60) / 10}s`,
  duration: `${7 + ((i * 3) % 50) / 10}s`,
  size: `${2 + (i % 4)}px`,
}));

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);


useEffect(() => {
  let value = 0;
  let progressInterval;
  let finishTimeout;
  let exitTimeout;
  let hideTimeout;
  let finished = false;

  const startTime = Date.now();

  // Smooth loading progress
  progressInterval = setInterval(() => {
    value = Math.min(value + 1, 90);
    setProgress(value);

    if (value >= 90) {
      clearInterval(progressInterval);
    }
  }, 50);

  // Finish only after page is loaded
  const finishLoading = () => {
    if (finished) return;

    finished = true;

    const elapsed = Date.now() - startTime;

    // Keep loader visible for at least 3 seconds
    const remaining = Math.max(0, 3000 - elapsed);

    finishTimeout = setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);

      // Allow progress bar to finish
      exitTimeout = setTimeout(() => {
        setExiting(true);

        // Smooth fade-out
        hideTimeout = setTimeout(() => {
          setVisible(false);
        }, 1100);

      }, 500);

    }, remaining);
  };

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, {
      once: true,
    });
  }

  return () => {
    clearInterval(progressInterval);
    clearTimeout(finishTimeout);
    clearTimeout(exitTimeout);
    clearTimeout(hideTimeout);

    window.removeEventListener("load", finishLoading);
  };
}, []);


  if (!visible) return null;

  return (
    <div
      className={`rlc-preloader ${
        exiting ? "rlc-preloader-exit" : ""
      }`}
    >
      {/* Background Effects */}
      <div className="rlc-background-glow"></div>
      <div className="rlc-background-glow glow-two"></div>

      {/* Animated Rings */}
      <div className="rlc-orbit orbit-one"></div>
      <div className="rlc-orbit orbit-two"></div>
      <div className="rlc-orbit orbit-three"></div>

      {/* Floating Particles */}
      {particles.map((particle, i) => (
        <span
          key={i}
          className="rlc-particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="rlc-loader-content">

        <div className="rlc-light-ring"></div>

        {/* Envelope GIF */}
        <div className="rlc-envelope-wrapper">
          <img
            src="/Red Letter Club Badge Animation (1.25x).gif"
            alt="Red Letter Club"
            className="rlc-envelope-gif"
          />
        </div>

        {/* Brand */}
        <div className="rlc-brand-text">
          <h1>THE RED LETTER CLUB</h1>
          <p>A LITTLE WORLD IN EVERY ENVELOPE</p>
        </div>

        {/* Progress */}
        <div className="rlc-progress-container">
          <div className="rlc-progress-track">
            <div
              className="rlc-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="rlc-loading-info">
            <span>PREPARING YOUR LETTER</span>
            <span>{progress}%</span>
          </div>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="rlc-bottom-decoration">
        MADE WITH LOVE, SENT WITH MEANING.
      </div>
    </div>
  );
}
