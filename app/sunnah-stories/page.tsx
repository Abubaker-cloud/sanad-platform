import Link from "next/link";
import Navbar from "@/components/Navbar";

const stories = [
  {
    title: "قصة أصحاب الغار",
    description:
      "ثلاثة نفر آواهم المبيت إلى غار، فتوسلوا إلى الله بصالح أعمالهم.",
    category: "قصص وعبر",
    source: "صحيح البخاري وصحيح مسلم",
    href: "/sunnah-stories/cave",
  },
  {
    title: "قصة الأبرص والأقرع والأعمى",
    description:
      "قصة ابتلاء ثلاثة رجال وكيف ظهرت حقيقة الشكر والجحود.",
    category: "قصص وعبر",
    source: "صحيح البخاري وصحيح مسلم",
    href: "/sunnah-stories/three-men",
  },
  {
    title: "قصة جريج العابد",
    description:
      "قصة العابد الذي ابتُلي بفتنة عظيمة وأظهر الله براءته.",
    category: "قصص وعبر",
    source: "صحيح البخاري وصحيح مسلم",
    href: "/sunnah-stories/juraij",
  },
  {
    title: "قصة الرجل الذي قتل مائة نفس",
    description:
      "قصة التوبة والرجوع إلى الله مهما عظمت الذنوب.",
    category: "التوبة والمغفرة",
    source: "صحيح مسلم",
    href: "/sunnah-stories/one-hundred-killers",
  },
];

export default function SunnahStoriesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8f6ef]">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="bg-[#145c45] px-6 py-20 text-center text-white">

        <p className="mb-4 text-sm text-[#e2c58e]">
          مكتبة سَنَد العلمية
        </p>

        <h1 className="mb-5 text-4xl font-bold">
          قصص من السنة النبوية
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
          قصص ومواقف وردت في السنة النبوية، نتعلم منها
          الهداية والإيمان والأخلاق، مع العناية بصحة الروايات
          وتوثيق مصادرها.
        </p>

      </section>

      {/* Stories */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="mb-10">

          <h2 className="text-2xl font-bold text-[#145c45]">
            قصص من السنة
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            مواقف نبوية وقصص صحيحة تحمل دروساً وعبرًا.
          </p>

        </div>

        {/* Stories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {stories.map((story) => (

            <Link
              key={story.href}
              href={story.href}
              className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#d9e6dc] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145c45] focus:ring-offset-2"
            >

              {/* Category */}
              <span className="mb-4 w-fit rounded-full bg-[#edf4ef] px-3 py-1 text-xs text-[#145c45] transition-colors duration-300 group-hover:bg-[#145c45] group-hover:text-white">
                {story.category}
              </span>

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold leading-relaxed text-[#145c45] transition-colors duration-300 group-hover:text-[#c5a66d]">
                {story.title}
              </h3>

              {/* Description */}
              <p className="flex-1 text-sm leading-7 text-gray-600">
                {story.description}
              </p>

              {/* Source */}
              <p className="mt-5 text-xs leading-6 text-gray-400">
                المصدر: {story.source}
              </p>

              {/* Read Button */}
              <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#edf4ef] py-3 text-sm font-semibold text-[#145c45] transition-all duration-300 group-hover:bg-[#145c45] group-hover:text-white">
                اقرأ القصة

                <span className="transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
              </div>

            </Link>

          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-[#103f30] px-6 py-10 text-center text-white">

        <h2 className="text-2xl font-bold">
          سَنَد | SANAD
        </h2>

        <p className="mt-3 text-sm text-white/70">
          من المعرفة إلى الفهم، ومن الفهم إلى العمل.
        </p>

        <p className="mt-6 text-xs text-white/50">
          © 2026 SANAD. جميع الحقوق محفوظة.
        </p>

      </footer>

    </main>
  );
}