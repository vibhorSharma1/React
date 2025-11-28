import React from "react";

function FlowingInfinity() {
  return (
    <div className="flex justify-center items-center h-screen bg-[#0a0a0a]">
      <svg
        width="260"
        height="160"
        viewBox="0 0 187.3 93.7"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* GOLD gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffcc66" />
            <stop offset="50%" stopColor="#ff9900" />
            <stop offset="100%" stopColor="#ffcc66" />
          </linearGradient>

          {/* Moving glow gradient (this one will animate along the path) */}
          <linearGradient id="movingGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,200,100,0.1)" />
            <stop offset="50%" stopColor="rgba(255,180,60,1)" />
            <stop offset="100%" stopColor="rgba(255,200,100,0.1)" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="-1 0"
              to="1 0"
              dur="3s"
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer faint circle */}
        <circle
          cx="93.6"
          cy="46.8"
          r="45"
          stroke="rgba(255, 200, 100, 0.12)"
          strokeWidth="1.2"
          fill="none"
        />

        {/* Infinity path group */}
        <g transform="rotate(25 93.6 46.8)">
          {/* Base soft glow (constant) */}
          <path
            d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5
              s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1
              c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5
              s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z"
            fill="none"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            opacity="0.5"
            filter="url(#glow)"
          />

          {/* Moving light effect */}
          <path
            d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5
              s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1
              c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5
              s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z"
            fill="none"
            stroke="url(#movingGlow)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="300"
            strokeDashoffset="0"
            filter="url(#glow)"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-600"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      </svg>
    </div>
  );
}

export default FlowingInfinity;
