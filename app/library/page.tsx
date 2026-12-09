"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const categories = [
  "الكل",
  "العقيدة",
  "الفقه",
  "الحديث",
  "السيرة",
];

const resources = [
  {
    id: 1,
    title: "السيرة النبوية",
    category: "السيرة",
    type: "سلسلة علمية",
    lessons: 26,
    level: "مبتدئ",
    instructor: "أحمد عامر - Ahmed Amer",
    description:
      "سلسلة تعليمية للتعرف على سيرة النبي ﷺ وأحداث حياته.",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLSSxr3Rf2_X2oKwiy4UhzIdj4ACzB6dee",
    imageUrl:
      "https://i.ytimg.com/vi/LI99lWP1zac/hqdefault.jpg",
  },
  {
    id: 2,
    title: "شرح الأربعين النووية",
    category: "الحديث",
    type: "سلسلة علمية",
    lessons: 50,
    level: "مبتدئ",
    instructor: "د. عثمان الخميس - Dr. Othman Alkamees",
    description:
      "شرح أحاديث الأربعين النووية، كل حديث في مقطع مستقل، مع بيان معاني الأحاديث وفوائدها.",
    playlistUrl:
      "https://youtube.com/playlist?list=PLx3Fh1kiMbreU3YrwJCE8CfioWaRwT7fy",
    imageUrl:
      "https://i.ytimg.com/vi/-ve9Hw1OKNQ/hqdefault.jpg",
  },
  {
    id: 3,
    title: "شرح كتاب أصول الإيمان (عقيدة)",
    category: "العقيدة",
    type: "سلسلة علمية",
    lessons: 27,
    level: "مبتدئ",
    instructor: "علاء حامد - Alaa Hamed",
    description:
      "شرح كتاب أصول الإيمان، ويتناول أصول العقيدة الإسلامية وقضايا الإيمان والتوحيد.",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PL1i_D1Vw3d5OOCuGDrC-t3cBIrSmYRAsg",
    imageUrl:
      "https://i.ytimg.com/vi/VR1xbVL2Pnw/hqdefault.jpg",
  },
  {
    id: 4,
    title: "شرح الفقه الميسر",
    category: "الفقه",
    type: "سلسلة علمية",
    lessons: 43,
    level: "مبتدئ",
    instructor: "د. عزيز بن فرحان العنزي",
    description:
      "سلسلة فقهية تعليمية تتناول أبواب الفقه المختلفة، وتشمل الجنائز والصيام والزكاة والحج والنكاح والطلاق.",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLq_jHaQTjtDdAboL1_RsN5ou40J1MaxCp",
    imageUrl:
      "https://i.ytimg.com/vi/5d4C353kiy0/hqdefault.jpg",
  },
];

export default function LibraryPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [search, setSearch] = useState("");

  const filteredResources = resources.filter((resource) => {
    const matchesCategory =
      activeCategory === "الكل" ||
      resource.category === activeCategory;

    const matchesSearch =
      resource.title.includes(search) ||
      resource.category.includes(search) ||
      resource.instructor.includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <main
      className="min-h-screen bg-[#f8f6ef]"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="bg-[#145c45] px-6 py-16 text-center text-white">
        <p className="mb-4 text-sm text-[#e2c58e]">
          اكتشف وتعلم
        </p>

        <h1 className="text-4xl font-bold">
          المكتبة العلمية
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
          استكشف العلوم والتخصصات، واعثر على المصادر والسلاسل
          العلمية التي تساعدك في رحلتك لطلب العلم.
        </p>
      </section>

      {/* Library Content */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* Search */}
        <div className="mx-auto mb-12 max-w-3xl">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ابحث عن تخصص أو سلسلة..."
            className="w-full rounded-xl border border-[#e5e0d4] bg-white px-6 py-5 text-sm outline-none transition focus:border-[#145c45]"
          />
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-[#145c45]">
            تصفح حسب التخصص
          </h2>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-6 py-3 text-sm transition ${
                  activeCategory === category
                    ? "bg-[#145c45] text-white"
                    : "border border-[#e5e0d4] bg-white text-gray-600 hover:border-[#145c45]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Title */}
        <div className="mb-7 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#145c45]">
            المصادر العلمية
          </h2>

          <span className="text-sm text-gray-500">
            {filteredResources.length} نتيجة
          </span>
        </div>

        {/* Cards */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filteredResources.map((resource) => (
              <article
                key={resource.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e9e5d9] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="h-44 w-full shrink-0 overflow-hidden bg-[#edf4ef]">
                  <img
                    src={resource.imageUrl}
                    alt={resource.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">

                  {/* Category and Level */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#b28c4c]">
                      {resource.category}
                    </span>

                    <span className="rounded-full bg-[#edf4ef] px-3 py-1 text-xs text-[#145c45]">
                      {resource.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 min-h-[3.5rem] text-lg font-bold leading-7 text-[#145c45]">
                    {resource.title}
                  </h3>

                  {/* Instructor */}
                  <p className="mt-2 min-h-6 text-xs font-semibold text-[#b28c4c]">
                    {resource.instructor}
                  </p>

                  {/* Description */}
                  <p className="mt-3 min-h-[5rem] text-sm leading-7 text-gray-500">
                    {resource.description}
                  </p>

                  {/* Lessons Information */}
                  <div className="mt-5 flex justify-between border-t border-[#eee9df] pt-5 text-xs text-gray-500">
                    <span>
                      {resource.lessons} درساً
                    </span>

                    <span>
                      متاحة للدراسة
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="mt-auto space-y-3 pt-6">
                    <a
                      href={`/series/${resource.id}`}
                      className="block w-full rounded-lg bg-[#145c45] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#0d4534]"
                    >
                      عرض السلسلة
                    </a>

                    <a
                      href={resource.playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-lg border border-[#145c45] py-3 text-center text-sm font-semibold text-[#145c45] transition hover:bg-[#edf4ef]"
                    >
                      مشاهدة على YouTube ↗
                    </a>
                  </div>

                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9d2c3] bg-white py-16 text-center">
            <p className="text-lg font-semibold text-[#145c45]">
              لا توجد نتائج
            </p>

            <p className="mt-3 text-sm text-gray-500">
              جرّب البحث بكلمات أخرى.
            </p>
          </div>
        )}

        {/* Note */}
        <p className="mt-10 rounded-xl bg-[#eeece3] p-5 text-sm leading-7 text-gray-600">
          تضم مكتبة سند مصادر علمية من قنوات ومحاضرين متخصصين.
          نعمل على تنظيم الدروس وإضافة المحتوى المكتوب التفصيلي
          والمراجع العلمية لكل سلسلة.
        </p>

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