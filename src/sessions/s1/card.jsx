import react from "../../assets/react.svg";

export default function Card() {
  return (
    <>
      <div className="flex flex-col gap-4 p-4 rounded-4xl border border-primary-600 bg-theme-800 transition shadow-2xl hover:scale-104">
        <div className="flex items-center justify-center">
          <img src={react} alt="" className="size-20"/>
        </div>

        <h1 className="text-center">Rect</h1>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat aperiam esse praesentium dolores repellat adipisci incidunt iure magni rem quidem? Distinctio animi facilis rerum tempore sunt aliquam totam rem maxime?</p>

        <button
          type="button"
          className="flex items-center justify-center px-4 py-3 rounded-full border border-primary-400 bg-primary-500 font-semibold italic cursor-pointer transition hover:bg-primary-400 active:scale-94 capitalize"
        >
          Learning
        </button>
      </div>
    </>
  );
}
