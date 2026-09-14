import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Gallery } from "../components/Gallery";

import { CiClock2 } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { MdMiscellaneousServices } from "react-icons/md";

import clsx from "clsx";
import toast from "react-hot-toast";

import facilities from "../constants/facilities";

import { useIsScrolled } from "../store";

const ServiceDetailsPage = () => {
  const { serviceName } = useParams();
  const navigate = useNavigate();

  const service = facilities.find((f) => f.label === serviceName);

  useEffect(() => {
    if (!service) {
      navigate("/services");

      toast.error(`${serviceName}: This service not found`);
    }
  }, [serviceName, service, navigate]);

  return (
    <div className="flex flex-col">
      <SrHeroSec service={service} />
      <div className="flex justify-center">
        <div className="container flex flex-col gap-5">
          <div className="grid grid-cols-5 gap-12">
            {/*//! Services Details */}
            <div className="col-span-5 md:col-span-2 flex flex-col gap-8">
              {/* subTitle, longDes */}
              <div className="flex flex-col gap-4">
                <div className="w-18 h-18 p-3 rounded-xl bg-white shadow-lg">
                  <img
                    src={service.icon}
                    alt="service-icon"
                    className="w-full h-full object-contain green-img-filter"
                  />
                </div>
                <h3 className="text-2xl font-bold">{service?.subTitle}</h3>
                <p>{service?.longDes}</p>
              </div>
              {/* service infos */}
              <div className="grid grid-cols-2 2xl:grid-cols-4 gap-6">
                {service?.infos?.map(({ title, des, icon }) => (
                  <div
                    key={title}
                    className="flex flex-col items-center text-center gap-6 bg-white p-4 rounded-xl shadow-lg"
                  >
                    <img
                      src={icon}
                      alt="service-infos-icon"
                      className="green-img-filter w-12"
                    />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-bold">{title}</h3>
                      <p>{des}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Availability time */}
              <div className="bg-primary-200/30 rounded-xl w-fit py-3 px-12 flex items-center gap-4">
                <CiClock2 className="size-8 text-primary-500" />
                <p>أوقات العمل: {service.availability}</p>
              </div>
            </div>

            {/*//! Services images */}
            <Gallery
              images={service?.images}
              title={service?.title}
              label={service?.label}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

//! HeroSec
import logo from "../assets/icons/logo.png";
import srDetailsIcon from "../assets/icons/facilities/list/serviceDetails.png";

function SrHeroSec({ service }) {
  const isScrolled = useIsScrolled((state) => state.isScrolled);
  const { images, label, title, des, price, availability, icon } = service;

  return (
    <div className="relative flex justify-center pt-17 pb-22 md:bg-top bg-move service">
      <div className="container z-3 flex flex-col items-center text-center">
        <div className="relative w-full flex justify-center">
          <img src={logo} alt="logo-icon" className="w-40 z-2" />
          <div className="absolute w-36 md:w-45 h-36 md:h-45 z-1 bottom-0 right-1/2 translate-1/2 p-6 bg-linear-to-b from-transparent via-[#d9bf7a]/30 to-transparent">
            <img
              src={icon}
              alt="service-icon"
              className="w-full h-full object-contain invert-100 opacity-50"
            />
          </div>
        </div>
        <div className="z-5 flex flex-col items-center text-center gap-2">
          <h1
            className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent! leading-[120%] drop-shadow-[0_2px_12px_rgba(255,255,255,.15)]"
            style={{
              backgroundImage: `
                linear-gradient(
                  180deg,
                  #ffffff 0%,
                  #faf7ef 25%,
                  #ecd3a0 60%,
                  var(--color-accent-400) 100%
                )
              `,
            }}
          >
            {title}
          </h1>
          <p className="text-sm sm:text-[16px] font-bold text-white/90! text-shadow-xs text-shadow-accent-800">
            {des}
          </p>
        </div>
        <div className="flex items-center gap-2 mt-6">
          <Link
            className="text-sm sm:text-lg font-semibold text-white/80! transition-colors duration-300 hover:text-accent-500!"
            to="/"
          >
            الرئيسية
          </Link>
          <IoIosArrowBack className="text-accent-500" />
          <Link
            className="text-sm sm:text-lg font-semibold text-white/80! transition-colors duration-300 hover:text-accent-500!"
            to="/services"
          >
            الخدمات
          </Link>
          <IoIosArrowBack className="text-accent-500" />
          <div className="flex items-center gap-1">
            <img
              src={srDetailsIcon}
              alt="chalet-details-icon"
              className="w-6 invert-100"
            />
            <p className="text-sm sm:text-lg font-semibold text-white! text-shadow-lg text-shadow-white/20">
              تفاصيل الخدمة
            </p>
          </div>
        </div>
      </div>
      {/*//* fixed icon (services page) */}
      <Link
        to="/services"
        className={clsx(
          "fixed z-30 bottom-29 right-5 bg-primary-400 p-2 rounded-full shadow-lg hover:shadow-primary-500/50 transition-all duration-300 hover:bg-primary-500/80 cursor-pointer group backdrop-blur-[2px]",
          !isScrolled && "translate-y-12 delay-200",
        )}
      >
        <MdMiscellaneousServices
          className={clsx(
            "text-2xl text-white group-hover:scale-110 transition-transform duration-300",
          )}
        />
      </Link>
      {/*//* shadow bottom bg */}
      <div className="absolute z-1 bottom-0 left-0 w-full h-full bg-linear-to-t from-main-bg via-[#72727260] to-[#0000001a]" />
    </div>
  );
}

export default ServiceDetailsPage;
