import Slider from "./slider";

import batman1 from "./images/batman/batman-1.jpg";
import batman2 from "./images/batman/batman-2.jpg";
import batman3 from "./images/batman/batman-3.jpg";
import batman4 from "./images/batman/batman-4.jpg";
import batman5 from "./images/batman/batman-5.jpg";

export default function E2() {
  const images = [batman1, batman2, batman3, batman4, batman5];

  return (
    <>
      <div className="h-100">
        <Slider images={images} />
      </div>
    </>
  );
}
