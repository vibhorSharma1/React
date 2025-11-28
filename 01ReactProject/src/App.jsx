import { useState } from 'react'


function App() {
  const [color, setColor] = useState("olive")

  return (
    <div className="w-full h-screen duration-12"
      style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-0">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-2 py-3 rounded-3xl">
          <button
            onClick={() => setColor("red")}
            className="outline-none px-3 py-1 shadow-lg text-white rounded-full"
            style={{ backgroundColor: "red" }}>Red</button>
          <button
            onClick={() => setColor("yellow")}
            className="outline-none px-3 py-1 shadow-lg text-slate-600 rounded-full"
            style={{ backgroundColor: "yellow" }}>Yellow</button>
          <button
            onClick={() => setColor("blue")}
            className="outline-none px-3 py-1 shadow-lg text-white rounded-full"
            style={{ backgroundColor: "blue" }}>Blue</button>
          <button
            onClick={() => setColor("green")}
            className="outline-none px-3 py-1 shadow-lg text-white rounded-full"
            style={{ backgroundColor: "green" }}>Green</button>
        </div>
      </div>
    </div>
  )
}

export default App
