import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(1);

  function handleadd() {
    setCount((prev) => prev + 1);
  }
  function handlesub() {
    setCount((prev) => prev - 1);
  }
  return (
    <div className="gap-x-4">
      <div
        className="border w-30 text-center p-2 hover:bg-green-400 cursor-pointer rounded-full"
        onClick={handleadd}
      >
        addition
      </div>
      <div>{count}</div>
      <div
        className="border w-30 text-center p-2 hover:bg-green-400 cursor-pointer rounded-full"
        onClick={handlesub}
      >
        subtraction
      </div>
    </div>
  );
}
