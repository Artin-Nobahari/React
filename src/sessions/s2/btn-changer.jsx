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
      className="p-4 rounded-full border border-primary-600 bg-primary-500 hover:bg-primary-600 transition active:scale-95 capitalize font-semibold"
    >
      {text}
    </button>
  );
}
