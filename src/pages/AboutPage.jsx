import { useState } from "react";
import HeroSec from "../components/HeroSec";
import AboutUs from "../components/home/AboutUs";
import PageLoader from "../components/PageLoader";

export default function AboutPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex flex-col gap-8">
      <PageLoader loading={loading} setLoading={setLoading} />
      {!loading && (
        <HeroSec
          title="من نحن"
          des="تعرف على رؤيتنا ورسالتنا، واكتشف لماذا تعد إطلالة العقارية خيارك الأمثل لاستئجار وامتلاك الوحدات السياحية."
        />
      )}

      {/*//! About sec */}
      <div className="flex items-center gap-10">
        <div className="container"></div>
      </div>
      <AboutUs />
    </div>
  );
}
