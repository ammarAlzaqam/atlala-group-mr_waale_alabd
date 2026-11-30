import { MdOutlineArrowBackIos } from "react-icons/md";
import { Link } from "react-router-dom";
import { MovingDesText, MovingTitleText } from "./motion/TextOpacity";

export default function HeroSec({ title, des }) {
  return (
    <div
      className="flex justify-center -mb-15 md:mb-0 h-100 bg-[linear-gradient(to_top,rgb(252,251,254)0%,rgba(252,251,254,0.6)35%,rgba(0,0,0,0.30)70%,rgba(0,0,0,0.45)100%),url('/images/main-herosec2.png')]"
      style={{
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container flex flex-col gap-4 pb-50 sm:pb-40 pt-30 sm:pt-40">
        <div className="flex flex-col items-center text-center gap-2">
          <MovingTitleText
            text={title}
            className="font-bold text-white! text-2xl sm:text-4xl text-shadow-lg text-shadow-black/80"
            effect="slideUp"
            from="center"
            duration="0.7"
          />
          <MovingDesText
            text={des}
            className="text-sm sm:text-base max-w-120 font-bold text-white! text-shadow-md text-shadow-black/80"
            effect="blur"
            staggerTime="0.07"
          />
        </div>
      </div>
    </div>
  );
}
