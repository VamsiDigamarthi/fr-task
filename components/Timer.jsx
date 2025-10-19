"use client";
import React, { useEffect, useState } from "react";

const Timer = () => {
  const targetDate = new Date("2025-12-31T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft(null);
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="w-full md:w-[10%] flex flex-wrap justify-between md:flex-col gap-4   p-1.5">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="flex flex-col">
          <p
            style={{
              // fontFamily: "var(--font-caveat)",
              fontFamily: "var(--font-playfair-display)",
            }}
            className="text-[clamp(3rem,5vw,5rem)] font-bold"
          >
            {value}
          </p>
          <span className="text-lg"> {label}</span>
        </div>
      ))}
    </div>
  );
};

export default Timer;
