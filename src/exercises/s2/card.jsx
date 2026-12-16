import data from "./data";

export default function Store({image, title, description, price}) {
    return (
        // card
        <div className="flex flex-col gap-4 p-4 rounded-4xl bg-theme-500 hover:bg-theme-600 border border-theme-400 transition">

            {/* image */}
            <div className="flex items-center justify-center">
                <img src={image} alt={title} />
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
            <div className="flex items-center justify-center">
                <p>{price}</p>
            </div>

            {/* price */}
            <div className="flex items-center justify-center">
                <button type="button" className="btn-primary">
                    add
                </button>
            </div>

        </div>
    )
}