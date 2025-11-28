import React from "react";
import { SiTicktick } from "react-icons/si";

function Card() {
  return (
    <>
      <div className="w-80  bg-black rounded-4xl border-1  border-gray-300 flex flex-col gap-4  shadow-2xl/80">
        {/* Gradient background layer */}
        <div className="relative">
            <span className="absolute top-2 left-2 w-14 h-6 bg-black rounded-md blur-[2px] opacity-70"></span>

        {/* Visible gradient text */}
        <span
          className="absolute top-5 left-2 px-2 py-0.5 font-semibold text-3xl 
                     bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 
                     bg-clip-text text-transparent 
                    drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)] 
                    tracking-wide"
        >
          Best
        </span>
        </div>

        <h1 className="text-4xl mt-13 ml-4 font-bold text-white">FREE</h1>
        <p className="p-2 ml-2 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 bg-clip-text text-transparent text-sm">Unlock offers free plan for personal use</p>
        <div>
          <ul className="text-white ml-5 space-y-3 mt-3 ">
            <li className="flex items-center gap-2"><SiTicktick />Calender and Scheduling</li>
            <li className="flex items-center gap-2"><SiTicktick />Broadcast</li>
            <li className="flex items-center gap-2"><SiTicktick />Conferencing</li>
          </ul>
        </div>
        <button className="relative p-2 m-6 w-65 rounded-2xl text-lg text-gray-400 font-medium bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900 border border-white overflow-hidden ">
  Selected plan
  <span className="absolute h-[600px] top-[-100px] left-[-100px] right-0 bottom-0 pointer-events-none rounded-2xl bg-pattern opacity-30"></span>
</button>
 </div>
    </>
  );
}

export default Card;
