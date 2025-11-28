import { useState } from 'react'

import './App.css'

function App() {
  let [count, setCount] = useState(0)
  const addValue=()=>{
    if(count<20){
      setCount(count+1)
    }
  }


  const removeValue=()=>{
    if(count>0){
      setCount(count-1)
    }
  }

  return (
    <>
      <h3>Counter {count}</h3>
      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
