import HeroSec from "../components/HeroSec";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8">
      <HeroSec
        title="من نحن"
        des="تعرف على رؤيتنا ورسالتنا، واكتشف لماذا تعد إطلالة العقارية خيارك الأمثل لاستئجار وامتلاك الوحدات السياحية."
      />
      {/*//! About sec */}
      <div className="flex items-center gap-10"></div>
    </div>
  );
}
