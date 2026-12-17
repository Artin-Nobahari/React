import { useState } from "react";

export default function Accordion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion">
      <button onClick={() => setOpen(!open)}>
        What is React?
        <span>{open ? "-" : "+"}</span>
      </button>

      {open && (
        <p>React is a JavaScript library for building user interfaces.</p>
      )}
    </div>
  );
}
