const lessons = {
  "1-1": {
    title: "مقدمة في علم العقيدة",
    category: "العقيدة",
    series: "مدخل إلى علم العقيدة",
    description:
      "درس تمهيدي للتعرف على علم العقيدة وأهميته ومكانته في العلوم الشرعية.",
    instructor: "سيُضاف اسم المحاضر",
    duration: "غير محدد",
    source: "لم تتم إضافة المصدر بعد",
    sourceUrl: "",
  },
  "1-2": {
    title: "معنى العقيدة وأهميتها",
    category: "العقيدة",
    series: "مدخل إلى علم العقيدة",
    description:
      "التعرف على معنى العقيدة وأهميتها في حياة المسلم.",
    instructor: "سيُضاف اسم المحاضر",
    duration: "غير محدد",
    source: "لم تتم إضافة المصدر بعد",
    sourceUrl: "",
  },
  "2-1": {
    title: "مقدمة في علم الفقه",
    category: "الفقه",
    series: "أساسيات الفقه الإسلامي",
    description:
      "مدخل تعريفي إلى علم الفقه ومجالاته.",
    instructor: "سيُضاف اسم المحاضر",
    duration: "غير محدد",
    source: "لم تتم إضافة المصدر بعد",
    sourceUrl: "",
  },
};

export function generateStaticParams() {
  return Object.keys(lessons).map((id) => ({
    id,
  }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const lesson = lessons[id as keyof typeof lessons];

  if (!lesson) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6ef]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#145c45]">
            الدرس غير موجود
          </h1>

          <a
            href="/library"
            className="mt-6 inline-block rounded-lg bg-[#145c45] px-6 py-3 text-white"
          >
            العودة إلى المكتبة
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6ef]">

      {/* Header */}
      <header className="border-b border-[#e9e5d9] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-3xl font-bold text-[#145c45]">
            سَنَد
            <span className="mr-2 text-xs font-normal text-[#c5a66d]">
              SANAD
            </span>
          </a>

          <a
            href="/library"
            className="text-sm font-semibold text-[#145c45]"
          >
            المكتبة العلمية
          </a>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-gray-500">
        <a href="/" className="hover:text-[#145c45]">
          الرئيسية
        </a>

        <span className="mx-2">/</span>

        <a href="/library" className="hover:text-[#145c45]">
          المكتبة
        </a>

        <span className="mx-2">/</span>

        <span className="text-[#145c45]">
          {lesson.category}
        </span>
      </div>

      {/* Lesson Content */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 lg:grid-cols-3">

        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-[#e9e5d9] bg-white p-7 md:p-10">

            <span className="rounded-full bg-[#edf4ef] px-4 py-2 text-xs font-semibold text-[#145c45]">
              {lesson.category}
            </span>

            <h1 className="mb-5 mt-7 text-3xl font-bold leading-relaxed text-[#145c45]">
              {lesson.title}
            </h1>

            <p className="leading-9 text-gray-600">
              {lesson.description}
            </p>

            {/* Lesson Player Placeholder */}
            <div className="mt-10 flex min-h-72 flex-col items-center justify-center rounded-xl bg-[#103f30] p-8 text-center text-white">

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 text-3xl">
                ▶
              </div>

              <h2 className="text-xl font-bold">
                محتوى الدرس
              </h2>

              <p className="mt-3 text-sm text-white/70">
                سيتم عرض الفيديو أو رابط المصدر الأصلي هنا.
              </p>

            </div>

            {/* Source */}
            <div className="mt-8 rounded-xl bg-[#f8f6ef] p-6">

              <h3 className="font-bold text-[#145c45]">
                المصدر الأصلي
              </h3>

              <p className="mt-3 text-sm text-gray-600">
                {lesson.source}
              </p>

              {lesson.sourceUrl && (
                <a
                  href={lesson.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-semibold text-[#145c45] underline"
                >
                  الانتقال إلى المصدر الأصلي
                </a>
              )}

            </div>

          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">

          <div className="rounded-2xl border border-[#e9e5d9] bg-white p-7">

            <h2 className="mb-6 text-xl font-bold text-[#145c45]">
              معلومات الدرس
            </h2>

            <div className="space-y-5 text-sm">

              <div>
                <p className="text-gray-400">
                  السلسلة العلمية
                </p>

                <p className="mt-2 font-semibold">
                  {lesson.series}
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  المحاضر
                </p>

                <p className="mt-2 font-semibold">
                  {lesson.instructor}
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  مدة الدرس
                </p>

                <p className="mt-2 font-semibold">
                  {lesson.duration}
                </p>
              </div>

            </div>

            <button
              disabled
              className="mt-8 w-full cursor-not-allowed rounded-lg bg-[#edf4ef] py-3 text-sm font-semibold text-[#145c45]"
            >
              حفظ الدرس — قريباً
            </button>

          </div>

          <div className="rounded-2xl bg-[#eeece3] p-7">

            <h3 className="font-bold text-[#145c45]">
              السلسلة العلمية
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {lesson.series}
            </p>

            <a
              href={id.startsWith("1-") ? "/series/1" : "/series/2"}
              className="mt-5 inline-block text-sm font-semibold text-[#145c45]"
            >
              عرض جميع الدروس ←
            </a>

          </div>

        </aside>

      </section>

      {/* Footer */}
      <footer className="bg-[#103f30] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">
          سَنَد | SANAD
        </h2>

        <p className="mt-3 text-sm text-white/70">
          من المعرفة إلى الفهم، ومن الفهم إلى العمل.
        </p>
      </footer>

    </main>
  );
}