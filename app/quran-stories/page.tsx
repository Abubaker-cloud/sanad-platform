import Link from "next/link";
import Navbar from "@/components/Navbar";

const stories = [
  {
    title: "قصة آدم عليه السلام",
    description: "بداية خلق الإنسان وقصة استخلافه في الأرض.",
    category: "قصص الأنبياء",
    href: "/quran-stories/adam",
  },
  {
    title: "قصة نوح عليه السلام",
    description: "دعوة نوح لقومه وصبره على أذى المكذبين.",
    category: "قصص الأنبياء",
    href: "/quran-stories/noah",
  },
  {
    title: "قصة إبراهيم عليه السلام",
    description: "رحلة التوحيد ومواقف إبراهيم عليه السلام مع قومه.",
    category: "قصص الأنبياء",
    href: "/quran-stories/ibrahim",
  },
  {
    title: "قصة يوسف عليه السلام",
    description: "قصة الصبر والابتلاء والعفو والتمكين.",
    category: "قصص الأنبياء",
    href: "/quran-stories/yusuf",
  },
];

export default function QuranStoriesPage() {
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
          قصص من القرآن الكريم
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
          تأمل في قصص القرآن الكريم، وتعرّف على أخبار الأنبياء
          والأمم السابقة، وما فيها من هداية وعبر وفوائد.
        </p>
      </section>

      {/* Stories */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-[#145c45]">
            قصص الأنبياء
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            قصص قرآنية مرتبة للتعلم والتدبر.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <Link
              key={story.href}
              href={story.href}
              className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#145c45] focus:ring-offset-2"
            >
              <span className="mb-4 w-fit rounded-full bg-[#edf4ef] px-3 py-1 text-xs text-[#145c45]">
                {story.category}
              </span>

              <h3 className="mb-3 text-xl font-bold text-[#145c45] transition group-hover:text-[#b28c4c]">
                {story.title}
              </h3>

              <p className="flex-1 text-sm leading-7 text-gray-600">
                {story.description}
              </p>

              <span className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#edf4ef] py-3 text-sm font-semibold text-[#145c45] transition group-hover:bg-[#145c45] group-hover:text-white">
                اقرأ القصة
                <span className="mr-2 transition group-hover:-translate-x-1">
                  ←
                </span>
              </span>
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