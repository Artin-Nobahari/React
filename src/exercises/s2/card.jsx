import { useState } from "react";

export default function Card({ image, title, description, price }) {

    function add() {
      
    }

  return (
    // card
    <div className="flex flex-col gap-4 p-4 rounded-4xl bg-theme-500 hover:bg-theme-600 border border-theme-400 transition">
      {/* image */}
      <div className="flex items-center justify-center h-80">
        <img src={image} alt={title} className="object-cover size-full rounded-4xl"/>
      </div>

      {/* title */}
      <div className="flex items-center justify-center">
        <h2 className="text-brand">{title}</h2>
      </div>

      {/* description */}
      <div className="flex items-center justify-center">
        <p>{description}</p>
      </div>

      {/* price */}
      <div className="flex items-center justify-center text-green-500 text-xl font-medium">
        <span>{price}T</span>
      </div>

      {/* price */}
      <div className="flex flex-col">
        <button type="button" className="btn-primary" onClick={add}>
          add
        </button>
      </div>
    </div>
  );
}
