import React, { useState, useEffect } from "react";
import { FaToggleOff } from "react-icons/fa";
import { FaToggleOn } from "react-icons/fa";
function DigitalWatch() {
  const [time, setTime] = useState(new Date());
  const [animateSec, setAnimateSec] = useState(false);
  const [is24Hour, setIs24Hour] = useState(true); // toggle ke liye state

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setAnimateSec(true);
      setTimeout(() => setAnimateSec(false), 300);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  let hours = time.getHours();
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");
  let ampm = "";

  if (!is24Hour) {
    ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // 12-hour format me convert
  }

  const formattedHours = hours.toString().padStart(2, "0");

  const day = time.toLocaleDateString("en-US", { weekday: "long" });
  const date = time.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="h-lvh bg-gradient-to-br from-purple-950 via-purple-700 to-purple-950 flex flex-col justify-center items-center">
        <div className="min-h-60 min-w-md bg-purple-950 rounded-3xl border-2 border-white/30 flex flex-col items-center">

          {/* Toggle Button */}
          {
            is24Hour ? (
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIs24Hour(false)}>
                <FaToggleOn className="text-green-500 text-3xl" />
                <span className="text-white font-semibold">24 Hours Format</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIs24Hour(true)}>
                <FaToggleOff className="text-gray-400 text-3xl" />
                <span className="text-white font-semibold">12 Hours Format</span>
              </div>
            )
          }

          <div className="flex gap-3 min-h-30 p-2 m-5">
            {/* Hours */}
            <div className="bg-gradient-to-b from-blue-400 to-blue-600 min-w-28 text-white rounded-2xl flex flex-col justify-center items-center font-bold text-sm">
              <span className="text-5xl">{formattedHours}{!is24Hour && (
                <div className="text-white text-sm  font-semibold">{ampm}</div>
              )}</span> HOURS
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-9 mt-5">
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block"></span>
            </div>

            {/* Minutes */}
            <div className="bg-gradient-to-b from-purple-400 to-purple-600 min-w-28 text-white rounded-2xl flex flex-col justify-center items-center font-bold text-lg">
              <span className="text-5xl">{minutes}</span> MINUTES
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-9 mt-5">
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block"></span>
            </div>

            {/* Seconds */}
            <div className="bg-gradient-to-b from-pink-400 to-pink-600 min-w-28 text-white rounded-2xl flex flex-col justify-center items-center font-bold text-lg">
              <span
                className={`text-5xl transform transition-all duration-300 ${animateSec
                    ? "opacity-0 -translate-y-2"
                    : "opacity-100 translate-y-0"
                  }`}
              >
                {seconds}
              </span>
              SECONDS
            </div>
          </div>

          {/* AM/PM only in 12-hour format */}


          {/* Date */}
          <div className="text-center text-3xl text-white mb-4">
            {day}, {date}
          </div>
        </div>
      </div>
    </>
  );
}

export default DigitalWatch;
