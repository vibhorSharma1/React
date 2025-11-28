import { useState } from "react";

function Child({ onClick }) {
  console.log("Child Rendered");
  return <button onClick={onClick}>Child Button</button>;
}

export default function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked!");
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increment {count}</button>
      <Child onClick={handleClick} />
    </>
  );
}

