import React, { useRef } from "react";

function App() {
  const inputRef = useRef(); // DOM reference store
  const logCountRef = useRef(0); // mutable counter without re-render

  const handleLog = () => {
    logCountRef.current += 1; // count increase
    console.log(`Log #${logCountRef.current}:`, inputRef.current.value);
  };

  const handleClear = () => {
    inputRef.current.value = ""; // input clear
    inputRef.current.focus();    // wapas focus
  };

  return (
    <div className="flex flex-col gap-3 p-5 max-w-sm mx-auto mt-10 bg-gray-100 rounded shadow">
      <input
        ref={inputRef}
        type="text"
        placeholder="Type something..."
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        autoFocus
      />
      <div className="flex gap-2">
        <button
          onClick={handleLog}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Log Value
        </button>
        <button
          onClick={handleClear}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default  App
;
