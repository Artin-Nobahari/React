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

  function goTo(index) {
    setIndex(index);
  }

  return (
    <div className="size-full rounded-4xl overflow-hidden relative">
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
            className="size-full shrink-0 object-cover"
          />
        ))}
      </div>

      <div className="absolute bottom-4 inset-x-0 flex justify-around items-center">
        <button type="button" className="btn-primary" onClick={back}>
          back
        </button>

        <div className="flex gap-1">
          {images.map((elem, i) => {
            return (
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  goTo(i);
                }}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <button type="button" className="btn-primary" onClick={next}>
          next
        </button>
      </div>
    </div>
  );
}
