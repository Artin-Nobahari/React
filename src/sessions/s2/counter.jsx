import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  //   use state => [ value , setter function ]

  function increase() {
    setCount(count + 1);
    console.log(count);
  }

  function decrease() {
    setCount(count - 1);
    console.log(count);
  }

  return (
    // increase
    <div className="flex gap-2 justify-around items-center">
      <button
        onClick={increase}
        type="button"
        className="flex items-center justify-center size-20 rounded-3xl text-4xl border border-green-400 bg-green-500 cursor-pointer transition hover:bg-green-600 active:scale-95 shadow-sm"
      >
        +
      </button>

      {/* show count */}
      <span className="flex items-center justify-center size-20 text-4xl bg-theme-500 rounded-full border border-theme-400 shadow-sm">
        {count}
      </span>

      {/* decrease */}
      <button
        onClick={decrease}
        type="button"
        className="flex items-center justify-center size-20 rounded-3xl text-4xl border border-red-400 bg-red-500 cursor-pointer transition hover:bg-red-600 active:scale-95 shadow-sm"
      >
        -
      </button>
    </div>
  );
}
