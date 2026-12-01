import HeroSec from "../components/HeroSec";
import protoImg from "../assets/images/options/porto.jpg";
import options from "../constants/options";
import { Link } from "react-router-dom";

export default function OptionsPage() {
  return (
    <div className="">
      <HeroSec
        title="وجهتك لإجازة لا تُنسى"
        des="اكتشف أفضل خيارات الإقامة والرحلات، واستمتع بتجربة صيفية مميزة مع إطلالة."
      />
      <div className="flex justify-center">
        <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {options.map(({ label, link, title, des, bg }) => (
            <div
              data-aos="fade-up"
              key={label}
              className="card bg-base-100 image-full shadow-sm"
            >
              <figure>
                <img src={bg} alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-primary-300!">{title}</h2>
                <p className="text-secondary-100!">{des}</p>
                <div className="card-actions justify-end">
                  <Link
                    to={link}
                    className="btn btn-primary bg-primary-500! text-white! border-0 shadow-md shadow-primary-500!"
                  >
                    تفاصيل الخدمة
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
