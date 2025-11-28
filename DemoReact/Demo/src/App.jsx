import { useState } from 'react'
import './App.css'
import ListRender from './Components/ListRender'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ListRender  abc={1} asdfas={"sfds"}/>
    </>
  )
}

export default App
