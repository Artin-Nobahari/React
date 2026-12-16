import { useState } from "react";

export default function Slider({ images }) {
  const [index, setIndex] = useState(0);

  function next() {
    if (index < images.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function back() {
    if (index > 0) {
      setIndex(index - 1);
    } else {
      setIndex(images.length - 1);
    }
  }

  return (
    <div className="size-full overflow-hidden relative">
      {/* images */}
      <div
        className="size-full flex transition-transform duration-500"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className="w-full h-full shrink-0 rounded-4xl object-cover"
          />
        ))}
      </div>

      <div className="absolute bottom-4 inset-x-0 flex justify-around items-center">
        <button type="button" className="btn-primary" onClick={back}>
          back
        </button>
        <button type="button" className="btn-primary" onClick={next}>
          next
        </button>
      </div>
    </div>
  );
}
