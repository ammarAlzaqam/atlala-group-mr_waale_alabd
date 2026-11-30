import { useMemo, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Thumbs,
  Autoplay,
  EffectFade,
  Keyboard,
  A11y,
  FreeMode,
  Mousewheel,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/thumbs";
import "swiper/css/free-mode";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdOutlineAutoMode } from "react-icons/md";
import { FaPlus } from "react-icons/fa";

import clsx from "clsx";
import selectIcon from "../assets/icons/chalets/details/select.png";

import toast from "react-hot-toast";
import { toastInfo } from "../utils/toast";

// أنماط مشتركة لأزرار التنقل — بتتظهر دايمًا على الموبايل، وبالـ hover بس على الديسكتوب
const NAV_BUTTON =
  "absolute z-20 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center bg-white/90 backdrop-blur-md text-primary-500 shadow-lg opacity-80 md:opacity-0 md:group-hover/gallery:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer";

export function Gallery({ images = [], label = "", title = "" }) {
  const [mainSwiper, setMainSwiper] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const [autoDisplay, setAutoDisplay] = useState(true);
  const [progress, setProgress] = useState(0);

  const RADIUS = 20;
  const CIRCUMFERENCE = useMemo(() => 2 * Math.PI * RADIUS, []);

  const VISIBLE_THUMBS = 4;
  const remainingCount = Math.max(images.length - VISIBLE_THUMBS, 0);

  const toggleAutoplay = () => {
    if (!mainSwiper) return;

    if (autoDisplay) {
      mainSwiper.autoplay.stop();

      setAutoDisplay(false);
      setProgress(0);

      toastInfo("تم إيقاف وضع العرض التلقائي");
    } else {
      mainSwiper.autoplay.start();

      setAutoDisplay(true);

      toast.success("تم تفعيل وضع العرض التلقائي");
    }
  };

  if (!images.length) {
    return null;
  }

  return (
    <div
      data-no-swipe
      className="
        md:sticky
        md:top-3

        col-span-5
        md:col-span-3

        w-full

        rounded-2xl
        overflow-hidden

        self-start

        flex
        flex-col
        gap-2
      "
    >
      {/* Ken Burns — حركة واحدة بسيطة على الصورة النشطة فقط، بتحترم إعدادات تقليل الحركة */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .services-main-swiper .swiper-slide-active .gallery-kenburns {
            animation: gallery-kenburns 6s ease-out forwards;
          }
        }
        @keyframes gallery-kenburns {
          from { transform: scale(1); }
          to { transform: scale(1.06); }
        }
      `}</style>

      {/* =========================
          MAIN GALLERY
      ========================= */}

      <div
        className="
          relative
          w-full
          aspect-10/12
          sm:aspect-16/11

          overflow-hidden
          rounded-2xl

          group/gallery

          bg-black
        "
        role="group"
        aria-roledescription="carousel"
        aria-label={`معرض صور ${title}`}
      >
        <Swiper
          modules={[Thumbs, Autoplay, EffectFade, Keyboard, A11y]}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          dir="rtl"
          speed={700}
          grabCursor={true}
          loop={images.length > 1}
          watchSlidesProgress
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{
            prevSlideMessage: "الصورة السابقة",
            nextSlideMessage: "الصورة التالية",
            slideLabelMessage: "الصورة {{index}} من {{slidesLength}}",
          }}
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          autoplay={
            autoDisplay && images.length > 1
              ? {
                  delay: 3500,
                  disableOnInteraction: false,
                }
              : false
          }
          onSwiper={setMainSwiper}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
            setProgress(0);
          }}
          onAutoplayTimeLeft={(_, _time, percentage) => {
            setProgress(1 - percentage);
          }}
          className="
            w-full
            h-full
            services-main-swiper
          "
        >
          {images.map((src, index) => (
            <SwiperSlide key={`${label}-${index}`}>
              <div
                className="
                  relative
                  w-full
                  h-full
                  overflow-hidden
                "
              >
                <img
                  src={src}
                  alt={`${title} - ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  draggable={false}
                  className="
                    gallery-kenburns
                    w-full
                    h-full
                    object-cover

                    select-none

                    transition-transform
                    duration-700
                  "
                />

                {/* Image overlay */}
                <div
                  className="
                    absolute
                    inset-0

                    bg-linear-to-t
                    from-black/40
                    via-transparent
                    to-black/10

                    pointer-events-none
                  "
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* =========================
            NAVIGATION
        ========================= */}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => mainSwiper?.slideNext()}
              aria-label="الصورة التالية"
              className={clsx(NAV_BUTTON, "right-3")}
            >
              <IoIosArrowForward className="text-xl md:text-2xl" />
            </button>

            <button
              type="button"
              onClick={() => mainSwiper?.slidePrev()}
              aria-label="الصورة السابقة"
              className={clsx(NAV_BUTTON, "left-3")}
            >
              <IoIosArrowBack className="text-xl md:text-2xl" />
            </button>
          </>
        )}

        {/* =========================
            COUNTER
        ========================= */}

        <div
          aria-hidden="true"
          className="
            absolute
            z-20

            top-4
            left-4

            px-3
            py-1.5

            rounded-full

            bg-black/50
            backdrop-blur-md

            border
            border-white/10

            text-white

            text-sm
            font-medium

            tabular-nums

            pointer-events-none
          "
        >
          {activeIndex + 1}
          <span className="mx-1 opacity-50">/</span>
          <span className="opacity-70 text-gray-300!">{images.length}</span>
        </div>

        {/* =========================
            AUTOPLAY
        ========================= */}

        {images.length > 1 && (
          <button
            type="button"
            onClick={toggleAutoplay}
            aria-label="تشغيل أو إيقاف العرض التلقائي"
            aria-pressed={autoDisplay}
            className={clsx(
              `
                absolute
                z-20

                bottom-4
                right-4

                w-11
                h-11

                rounded-full

                flex
                items-center
                justify-center

                backdrop-blur-md

                border
                border-white/15

                cursor-pointer

                transition-all
                duration-300
              `,
              autoDisplay
                ? `
                  bg-primary-500
                  shadow-lg
                  shadow-primary-500/40
                  scale-105
                `
                : `
                  bg-black/55
                  hover:bg-black/75
                `,
            )}
          >
            {autoDisplay && (
              <svg
                key={`${label}-progress`}
                className="absolute inset-0 -rotate-90"
                viewBox="0 0 48 48"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="var(--color-primary-500)"
                  strokeWidth="3"
                />

                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="var(--color-primary-400)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                  className="transition-none"
                />
              </svg>
            )}

            <MdOutlineAutoMode
              className={clsx(
                "text-2xl text-white transition-none",
                !autoDisplay && "text-gray-300",
              )}
              style={{
                transform: `rotate(${90 + progress * 360}deg)`,
              }}
            />
          </button>
        )}
      </div>

      {/* =========================
          THUMBNAILS
      ========================= */}

      {images.length > 1 && (
        <div
          className="
            relative
            w-full
          "
          data-no-swipe
        >
          <Swiper
            modules={[Thumbs, FreeMode, Mousewheel, A11y]}
            onSwiper={setThumbsSwiper}
            watchSlidesProgress
            watchOverflow
            grabCursor
            freeMode={{ enabled: true, sticky: false }}
            mousewheel={{ forceToAxis: true, sensitivity: 0.5 }}
            dir="rtl"
            slidesPerView={VISIBLE_THUMBS}
            spaceBetween={8}
            breakpoints={{
              640: {
                slidesPerView: VISIBLE_THUMBS,
                spaceBetween: 8,
              },

              768: {
                slidesPerView: VISIBLE_THUMBS,
                spaceBetween: 10,
              },
            }}
            className="
              w-full
              services-thumbs-swiper
            "
          >
            {images.map((src, index) => (
              <SwiperSlide key={`thumb-${index}`}>
                <button
                  type="button"
                  aria-label={`عرض الصورة رقم ${index + 1}`}
                  aria-current={activeIndex === index}
                  className={clsx(
                    `
                      relative
                      w-full

                      aspect-5/4
                      md:aspect-video

                      overflow-hidden
                      rounded-xl

                      select-none

                      transition-all
                      duration-300

                      outline-2
                      outline-offset-1
                      outline-transparent

                      cursor-pointer
                    `,
                    activeIndex === index
                      ? `
                        outline-white!
                        shadow-lg
                        shadow-primary-500/30
                      `
                      : `
                        hover:outline-white!
                        hover:shadow-lg
                        hover:shadow-primary-500/30
                      `,
                  )}
                >
                  <img
                    src={src}
                    alt={`${title} thumbnail ${index + 1}`}
                    loading="lazy"
                    draggable={false}
                    className="
                      w-full
                      h-full

                      object-cover

                      select-none

                      transition-transform
                      duration-500

                      hover:scale-105
                    "
                  />

                  {/* Active overlay */}
                  <div
                    className={clsx(
                      `
                        absolute
                        inset-0

                        rounded-xl

                        flex
                        items-center
                        justify-center

                        transition-all
                        duration-300
                      `,
                      activeIndex === index
                        ? `
                          bg-primary-500/45
                          opacity-100
                        `
                        : `
                          bg-black/0
                          opacity-0
                        `,
                    )}
                  >
                    <div
                      className="
                        h-1/2
                        aspect-square
                        rounded-full

                        bg-white
                        backdrop-blur-sm

                        flex
                        items-center
                        justify-center

                        shadow-lg
                      "
                    >
                      <img
                        src={selectIcon}
                        alt=""
                        className="
                          w-1/2
                          h-1/2
                          opacity-80
                        "
                      />
                    </div>
                  </div>

                  {/* Number */}
                  <span
                    className={clsx(
                      `
                        absolute

                        bottom-1
                        right-1

                        sm:bottom-1.5
                        sm:right-1.5

                        min-w-5
                        h-5

                        px-1

                        rounded-full

                        flex
                        items-center
                        justify-center

                        bg-black/50
                        backdrop-blur-sm

                        text-secondary-200!

                        text-[10px]
                        font-medium

                        transition-opacity
                        duration-300
                      `,
                      activeIndex === index ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {index + 1}
                  </span>

                  {/* "+N صور" — متدمجة فوق آخر صورة مصغّرة ظاهرة، والكليك بيعدي لتحت
                      عشان الـ Thumbs module يفتح نفس الصورة زي أي ثامبنيل تاني */}
                  {index === VISIBLE_THUMBS - 1 && remainingCount > 0 && (
                    <div
                      aria-hidden="true"
                      className="
                        absolute
                        inset-0

                        rounded-xl

                        bg-black/60
                        backdrop-blur-sm

                        pointer-events-none

                        flex
                        flex-col
                        items-center
                        justify-center
                        gap-0.5
                      "
                    >
                      <div className="flex items-center gap-1">
                        <p className="text-white! text-xl sm:text-2xl leading-none font-semibold">
                          {remainingCount}
                        </p>
                        <FaPlus className="text-white text-xs sm:text-sm" />
                      </div>
                      <p className="text-white! text-[10px] sm:text-xs opacity-85">
                        {remainingCount === 1 ? "صورة" : "صور"}
                      </p>
                    </div>
                  )}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}
