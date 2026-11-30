import { Link, Outlet } from "react-router-dom";
import Header from "../components/mainLayout/Header";
import Footer from "../components/mainLayout/Footer";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorites, useIsScrolled } from "../store";
import clsx from "clsx";
import { FaWhatsapp } from "react-icons/fa";

export default function HomeLayout() {
  const favorites = useFavorites((state) => state.favorites);
  const isScrolled = useIsScrolled((state) => state.isScrolled);
  const setIsScrolled = useIsScrolled((state) => state.setIsScrolled);

  return (
    <div className="flex min-h-dvh flex-col overflow-x-hidden">
      <Header />

      <main className="grow">
        <Outlet />
      </main>

      <Footer />

      {/*//* fixed icons (favorites) */}
      <Link
        to="/chalets/favorites"
        className={clsx(
          "fixed z-30 bottom-29 right-5 bg-red-500 p-2 rounded-full shadow-lg hover:shadow-red-500/50 transition-all duration-300 hover:bg-red-500/80 cursor-pointer group backdrop-blur-[2px]",
          favorites.length > 0
            ? "opacity-100!"
            : "opacity-0! pointer-events-none translate-y-2",
          !isScrolled && "translate-y-12 delay-200",
        )}
      >
        <MdFavoriteBorder
          className={clsx(
            "text-2xl text-white group-hover:scale-110 transition-transform duration-300",
          )}
        />
      </Link>
    </div>
  );
}
