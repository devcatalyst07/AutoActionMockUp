import React, { useState, useEffect } from "react";

const gifs = [
  "https://cdn.carthrottle.com/uploads/articles/fmngaibzcgs1mn9qlp4d-56717f29e5897.gif?width=1600",
  "https://forum.eclipse-rp.net/uploadsnew/monthly_2024_01/RallyARG.gif.e459706a4dcaf4ffc7559963602cd39c.gif",
  "https://media.zenfs.com/en/road_track_223/c566ba6935bf8f3e9c1881471577958b",
  "https://cdn.carthrottle.com/uploads/articles/pxsxzj2sdkvmlhoiuuqg-56717f8d2660f.gif?width=1600",
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % gifs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[600px] sm:h-[800px] w-full overflow-hidden">
      {/* Carousel GIFs */}
      {gifs.map((gif, index) => (
        <img
          key={index}
          src={gif}
          alt={`Hero Banner ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500 transform ${
            index === currentIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
          style={{ filter: "brightness(0.75) contrast(1.05)" }}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center text-center text-white">
        {/* Racing-style animated text */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 font-sans animate-racing">
          Where Wheels Meet Passion
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl mb-6 max-w-3xl mx-auto font-light animate-racing delay-200 text-gray-100">
          Connecting drivers with the perfect car, making every journey unforgettable. From the first mile to the last, we deliver quality vehicles you can trust.
        </p>
      </div>

      {/* Tailwind custom animation */}
      <style>{`
        @keyframes racing {
          0% { transform: translateX(-2px); }
          50% { transform: translateX(2px); }
          100% { transform: translateX(-2px); }
        }
        .animate-racing { animation: racing 0.6s ease-in-out infinite; }
        .animate-racing.delay-200 { animation-delay: 0.2s; }
      `}</style>
    </section>
  );
};

export default Hero;
