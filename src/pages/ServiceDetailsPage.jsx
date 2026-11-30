import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Gallery } from "../components/Gallery";

import { CiClock2, CiPlay1 } from "react-icons/ci";
import { IoIosArrowBack, IoMdPlay } from "react-icons/io";
import { MdMiscellaneousServices } from "react-icons/md";
import { FaCheck } from "react-icons/fa6";

import clsx from "clsx";
import toast from "react-hot-toast";

import facilities from "../constants/facilities";

import { useIsScrolled } from "../store";

import serviceVideo from "../assets/videos/aquapark.mp4";
import { IoLocationOutline } from "react-icons/io5";

const ServiceDetailsPage = () => {
  const { serviceName } = useParams();
  const navigate = useNavigate();
  const [isPlay, setIsPlay] = useState(false);

  const service = facilities.find((f) => f.label === serviceName);

  const videoRef = useRef(null);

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
        <div className="container flex flex-col gap-5 pb-6">
          {/*//! Service (title, infos) and images */}
          <div className="grid grid-cols-5 gap-12 pb-8">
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
          {/*//! Service (about, contact) and video */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {/*//* Right des */}
            <div className="flex flex-col gap-8">
              {/* title and aboutText */}
              <div className="flex flex-col gap-4">
                <h2 className="font-bold text-2xl">عن {service.title}</h2>
                <p>{service.about}</p>
              </div>
              {/* details list */}
              <div className="flex flex-col gap-3">
                {service.details.map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-7 h-7 flex items-center p-1.5 justify-center bg-primary-100 rounded-full">
                      <FaCheck className=" text-primary-600! w-full h-full object-contain" />
                    </div>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
            {/*//* Left Video */}
            <div className="relative aspect-square md:aspect-video rounded-2xl overflow-hidden">
              <video
                src={serviceVideo}
                poster={service.coverImg}
                ref={videoRef}
                controls={isPlay}
                className={clsx(
                  "w-full h-full flex-1",
                  isPlay ? " object-contain" : " object-cover",
                )}
              >
                الفيديو غير متوفر
              </video>
              <div
                className={clsx(
                  "absolute top-0 right-0 w-full h-full flex justify-center items-center transition-opacity bg-neutral-800/50 rounded-2xl",
                  isPlay && "opacity-0 pointer-events-none",
                )}
              >
                <div
                  className={clsx(
                    "relative z-10 flex justify-center items-center p-2.5 w-16 h-16 bg-primary-400/60 rounded-full border-3 border-primary-400/80 cursor-pointer",
                    "play-icon-wrapper transition-all hover:scale-110 hover:border-secondary-500",
                  )}
                  onClick={() => {
                    setIsPlay(true);
                    videoRef.current.play();
                  }}
                >
                  <IoMdPlay className="text-white w-full h-full" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-x-12 gap-y-16 py-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d252.8352475840224!2d27.170587299797923!3d31.369400834527145!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1462015424b892b1%3A0x46702d1a3bc456d5!2z2YXYs9is2K8g2KjZiNix2KrZiCDZhdi32LHZiNit!5e1!3m2!1sar!2seg!4v1790414723720!5m2!1sar!2seg"
              width="100%"
              style={{ border: 0, borderRadius: "18px" }}
              className="aspect-square md:aspect-video"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
            <div className="flex flex-col gap-7 md:gap-9">
              <h1 className="font-bold text-2xl">تواصل معنا</h1>
              <div className="flex flex-col md:flex-row md:flex-wrap gap-3 md:gap-8">
                {service.contactInfos.map((item) => (
                  <div className="flex items-center gap-5">
                    <img
                      src={item.icon}
                      alt="contact-icon"
                      className="w-8 h-8 object-contain green-img-filter"
                    />
                    <div className="flex flex-col">
                      <p className="font-semibold text-lg">{item.title}</p>
                      <p>{item.des}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-1 items-center text-center p-4 bg-primary-200/30 rounded-2xl ">
                <h3 className="font-bold text-lg">للاستفسارات والاستعلامات</h3>
                <p>يرجي التواصل معنا عبر الهاتف او واتساب</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

//! HeroSec
import logo from "../assets/icons/logo.png";
import srDetailsIcon from "../assets/icons/facilities/list/serviceDetails.png";
import { BiPlay } from "react-icons/bi";
import { FaPlay } from "react-icons/fa";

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
