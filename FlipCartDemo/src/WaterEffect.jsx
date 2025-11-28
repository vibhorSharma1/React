import React, { useRef } from "react";

export default function WaterEffect() {
  const waterRef = useRef(null);

  // Move water effect on mouse movement
  const handleMouseMove = (e) => {
    const water = waterRef.current;
    if (!water) return;
    
    // Get viewport relative cursor coordinates
    const x = e.clientX;
    const y = e.clientY;
    water.style.left = `${x - 100}px`; // center the effect
    water.style.top = `${y - 100}px`;
  };

  return (
    <div
      className="w-screen h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-900 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-0 flex justify-center items-center z-10 pointer-events-none">
        <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-xl tracking-wide select-none">
          Water Effect Demo
        </h1>
      </div>
      {/* Water Ripple */}
      <div
        ref={waterRef}
        className="pointer-events-none z-50 fixed w-[200px] h-[200px] rounded-full
        bg-gradient-to-br from-white/70 via-blue-200/60 to-cyan-300/40
        blur-2xl opacity-80 transition-all duration-200"
        style={{
          left: "50vw",
          top: "50vh",
        }}
      />
    </div>
  );
}
