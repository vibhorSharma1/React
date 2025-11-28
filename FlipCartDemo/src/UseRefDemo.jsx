import {useState,useEffect,useRef} from 'react'

function UseRefDemo() {
  const [text,setText]=useState("");
  const textLogCount=useRef(0);
  const textAreaRef=useRef();
  
  useEffect(()=>{
    const timer=setTimeout(()=>{
      console.log("Last Saved At",new Date().toTimeString().split(" ")[0]);
      textLogCount.current+=1;
    },2000);
    return ()=>clearTimeout(timer);
  },[text]);
  function handleClear(){
    setText("");
    textAreaRef.current.focus();
  }

  return (
    <>
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 h-screen">
        <div className=" flex flex-col  gap-4 p-6 max-w-lg mx-auto  bg-blue-400/20 backdrop-blur-lg rounded-2xl shadow-lg border border-white/30">
        <textarea ref={textAreaRef}
          className="border-2 border-blue-400 h-32 rounded-xl p-4 resize-none bg-white/30 placeholder-gray-600 text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all duration-300 shadow-inner"
          placeholder="Type your note here..."
          value={text}
          onChange={(e)=>setText(e.target.value)}
        ></textarea>
        <button
          className="bg-blue-500 text-white px-6 py-2 rounded-xl shadow-lg hover:bg-blue-600 hover:scale-105 transition-transform duration-300 mx-auto font-semibold"
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
      </div>


    </>
  )
}

export default UseRefDemo;