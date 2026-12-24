import { useState } from "react";

export default function BtnChanger() {
  const [text, setText] = useState("dark");

  return (
    <button
      onClick={() => {
        setText((prev) => {
          if (prev === "dark") {
            document.documentElement.classList.replace(prev, "light");
            return "light";
          } else {
            document.documentElement.classList.replace(prev, "dark");
            return "dark";
          }
        });
      }}
      type="button"
      className="px-4 py-2 w-full rounded-full border border-primary-600 bg-primary-500 hover:bg-primary-600 transition active:scale-95 capitalize font-semibold"
    >
      {text}
    </button>
  );
}
