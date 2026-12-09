import Link from "next/link";
import Navbar from "@/components/Navbar";

const sections = [
  {
    number: "01",
    title: "المكتبة العلمية",
    description:
      "مكتبة تجمع السلاسل والدروس والمصادر العلمية في مكان واحد، بصورة منظمة تسهّل رحلة طلب العلم.",
    href: "/library",
    action: "استكشف المكتبة",
  },
  {
    number: "02",
    title: "قصص من القرآن الكريم",
    description:
      "تعرّف على القصص الواردة في القرآن الكريم، وتأمل ما تحمله من هداية ودروس وعبر.",
    href: "/quran-stories",
    action: "اكتشف القصص",
  },
  {
    number: "03",
    title: "قصص من السنة النبوية",
    description:
      "اقرأ القصص والمواقف الواردة في السنة النبوية، مع العناية بالمصادر والتوثيق.",
    href: "/sunnah-stories",
    action: "اكتشف القصص",
  },
];

export default function HomePage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8f6ef]">

      <Navbar />

      {/* Hero Section */}
      <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[#145c45] px-6 py-24 text-center text-white">

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[450px] w-[450px] rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-4xl">

          <span className="inline-block rounded-full border border-[#e2c58e]/40 px-6 py-2 text-sm text-[#e2c58e]">
            منصة للعلم والمعرفة
          </span>

          <h1 className="mt-10 text-5xl font-bold leading-tight md:text-7xl">
            سَنَد
          </h1>

          <h2 className="mt-5 text-3xl font-bold leading-relaxed md:text-5xl">
            رحلتك في{" "}
            <span className="text-[#e2c58e]">
              طلب العلم
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-9 text-white/80 md:text-lg">
            منصة علمية تهدف إلى جمع المعرفة وتنظيم المحتوى
            العلمي، وتيسير الوصول إلى المصادر والدروس
            التي تعين على التعلم والفهم.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">

            <Link
              href="/library"
              className="rounded-xl bg-[#e2c58e] px-9 py-4 font-bold text-[#145c45] transition hover:bg-[#c9a96d]"
            >
              استكشف المنصة
            </Link>

            <Link
              href="#about"
              className="rounded-xl border border-white/40 px-9 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              تعرف على سَنَد
            </Link>

          </div>

        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-24"
      >

        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-4 text-sm font-semibold text-[#b28c4c]">
            من نحن؟
          </p>

          <h2 className="text-3xl font-bold text-[#145c45] md:text-4xl">
            عن منصة سَنَد
          </h2>

          <p className="mt-8 text-base leading-10 text-gray-600 md:text-lg">
            سَنَد منصة علمية تعليمية تسعى إلى توفير بيئة
            منظمة للمعرفة، تجمع المصادر والدروس والمحتوى
            العلمي في مكان واحد، وتساعد المتعلم على الوصول
            إلى العلم بصورة واضحة وميسرة.
          </p>

        </div>

      </section>

      {/* Sections */}
      <section className="bg-white px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="mb-3 text-sm font-semibold text-[#b28c4c]">
              استكشف المنصة
            </p>

            <h2 className="text-3xl font-bold text-[#145c45] md:text-4xl">
              ماذا تقدم سَنَد؟
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-500">
              ثلاثة أقسام رئيسية تجمع لك مصادر التعلم
              والقصص والمعرفة في مكان واحد.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {sections.map((section) => (

              <article
                key={section.number}
                className="flex flex-col rounded-2xl border border-[#e9e5d9] bg-[#f8f6ef] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <span className="text-sm font-bold text-[#b28c4c]">
                  {section.number}
                </span>

                <h3 className="mt-6 text-xl font-bold leading-8 text-[#145c45]">
                  {section.title}
                </h3>

                <p className="mt-5 flex-1 text-sm leading-8 text-gray-600">
                  {section.description}
                </p>

                <Link
                  href={section.href}
                  className="mt-8 inline-flex w-fit items-center gap-2 font-bold text-[#145c45] transition hover:text-[#b28c4c]"
                >
                  {section.action}
                  <span>←</span>
                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* Vision and Mission */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-8 md:grid-cols-2">

          <div className="rounded-2xl bg-[#145c45] p-9 text-white md:p-12">

            <p className="text-sm font-semibold text-[#e2c58e]">
              رؤيتنا
            </p>

            <h2 className="mt-5 text-2xl font-bold">
              معرفة منظمة ومتاحة
            </h2>

            <p className="mt-5 leading-9 text-white/80">
              أن تكون سَنَد مساحة علمية تجمع المعرفة
              وتسهل الوصول إليها، وتدعم رحلة التعلم
              والاستفادة من المصادر العلمية.
            </p>

          </div>

          <div className="rounded-2xl border border-[#e9e5d9] bg-white p-9 md:p-12">

            <p className="text-sm font-semibold text-[#b28c4c]">
              رسالتنا
            </p>

            <h2 className="mt-5 text-2xl font-bold text-[#145c45]">
              تيسير رحلة طلب العلم
            </h2>

            <p className="mt-5 leading-9 text-gray-600">
              تقديم محتوى علمي منظم وموثق، يساعد
              المتعلمين على الاستفادة من الدروس
              والمصادر بطريقة واضحة وميسرة.
            </p>

          </div>

        </div>

      </section>

      {/* Call to Action */}
      <section className="bg-[#145c45] px-6 py-20 text-center text-white">

        <h2 className="text-3xl font-bold md:text-4xl">
          ابدأ رحلتك العلمية مع سَنَد
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/75">
          اكتشف المكتبة العلمية، واستفد من المحتوى
          والمصادر المتاحة، واجعل التعلم جزءاً من رحلتك.
        </p>

        <Link
          href="/library"
          className="mt-9 inline-block rounded-xl bg-[#e2c58e] px-10 py-4 font-bold text-[#145c45] transition hover:bg-[#c9a96d]"
        >
          تصفح المكتبة العلمية
        </Link>

      </section>

      {/* Footer */}
      <footer className="bg-[#103f30] px-6 py-12 text-center text-white">

        <h2 className="text-3xl font-bold">
          سَنَد
          <span className="mr-2 text-sm font-normal text-[#e2c58e]">
            SANAD
          </span>
        </h2>

        <p className="mt-5 text-sm leading-8 text-white/70">
          من المعرفة إلى الفهم، ومن الفهم إلى العمل.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-7 text-sm text-white/70">

          <Link href="/library" className="hover:text-[#e2c58e]">
            المكتبة العلمية
          </Link>

          <Link href="/quran-stories" className="hover:text-[#e2c58e]">
            قصص القرآن
          </Link>

          <Link href="/sunnah-stories" className="hover:text-[#e2c58e]">
            قصص السنة
          </Link>

        </div>

        <p className="mt-10 text-xs text-white/40">
          © 2026 SANAD. جميع الحقوق محفوظة.
        </p>

      </footer>

    </main>
  );
}
