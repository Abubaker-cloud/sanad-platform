import Link from "next/link";
import Navbar from "@/components/Navbar";

const sections = [
  {
    number: "01",
    title: "بداية البحث عن التوبة",
    content: [
      "كان هناك رجل من بني إسرائيل قتل تسعاً وتسعين نفساً، ثم شعر برغبة في معرفة هل يمكن أن يتوب الله عليه بعد كل ما ارتكبه من جرائم.",
      "فبدأ يسأل عن أعلم أهل الأرض، حتى دُلَّ على راهب، فذهب إليه وأخبره بأنه قتل تسعاً وتسعين نفساً، ثم سأله: هل لي من توبة؟",
      "فأجابه الراهب بأنه لا توبة له.",
      "فغضب الرجل من جوابه، فقتله، وأكمل به المائة.",
      "وهكذا أصبح قد قتل مائة نفس، لكنه لم يتوقف عن البحث عن طريق التوبة.",
    ],
  },
  {
    number: "02",
    title: "لقاء العالم وبشارة التوبة",
    content: [
      "بعد أن قتل الراهب، عاد الرجل يسأل عن أعلم أهل الأرض، حتى دُلَّ على رجل عالم.",
      "فذهب إليه وأخبره أنه قتل مائة نفس، وسأله: هل لي من توبة؟",
      "فأجابه العالم: نعم، ومن يحول بينه وبين التوبة؟",
      "لم يغلق العالم باب الأمل أمامه، ولم يقل له إن ذنبه أكبر من أن يُغفر، بل أخبره أن باب التوبة مفتوح.",
      "ثم أرشده إلى طريق عملي يساعده على التوبة، فقال له أن ينطلق إلى أرض فيها أناس يعبدون الله، وأن يعبد الله معهم، وألا يرجع إلى أرضه؛ لأنها أرض سوء.",
    ],
  },
  {
    number: "03",
    title: "الرحيل إلى أرض الصالحين",
    content: [
      "استجاب الرجل لنصيحة العالم، وانطلق قاصداً الأرض التي يوجد فيها أناس يعبدون الله.",
      "ترك وراءه أرضه السابقة، وبدأ رحلة جديدة يريد فيها أن يغير حياته، وأن يكون قريباً من أهل الطاعة والعبادة.",
      "لم يكن قد وصل إلى الأرض التي قصدها بعد، لكنه كان قد اتخذ قراراً صادقاً بالرجوع إلى الله.",
      "وهنا وقع أمر لم يكن في حسبانه.",
    ],
  },
  {
    number: "04",
    title: "الموت في الطريق",
    content: [
      "وبينما الرجل في طريقه إلى الأرض التي قصدها، أدركه الموت قبل أن يصل إلى وجهته.",
      "مات قبل أن يتمكن من العيش بين الصالحين كما أراد.",
      "عندها اختصمت فيه ملائكة الرحمة وملائكة العذاب.",
      "فقالت ملائكة العذاب إنه لم يعمل خيراً قط، وإنه صاحب مائة جريمة قتل.",
      "أما ملائكة الرحمة فقالت إنه جاء تائباً، مقبلاً بقلبه إلى الله، وقد ترك أرض المعصية واتجه إلى أرض الطاعة.",
    ],
  },
  {
    number: "05",
    title: "حكم الله بالرحمة",
    content: [
      "بعث الله إليهم مَلَكاً في صورة آدمي ليحكم بينهم.",
      "فأمرهم أن يقيسوا المسافة بين الأرض التي خرج منها الرجل والأرض التي كان يقصدها، وقال لهم: إلى أيتهما كان أقرب فهو من أهلها.",
      "فأوحى الله إلى الأرض التي خرج منها أن تبتعد، وإلى الأرض التي كان يقصدها أن تقترب.",
      "ثم قاسوا المسافة بين الأرضين، فوجدوه أقرب إلى الأرض التي أراد، أي الأرض التي كان فيها أهل العبادة والطاعة.",
      "فكانت النتيجة أن قبضته ملائكة الرحمة.",
      "وفي رواية الحديث ورد أن الرجل لما جاءه الموت نأى بصدره نحو الأرض التي كان يقصدها.",
      "وهكذا كانت توبته الصادقة ورحلته إلى أرض الصالحين سبباً في أن تناله رحمة الله.",
    ],
  },
];

const lessons = [
  {
    title: "سعة رحمة الله تعالى",
    description:
      "مهما عظم ذنب الإنسان، فإن باب التوبة مفتوح ما دام لم يأتِ مانع من قبولها، ولا ينبغي أن ييأس من رحمة الله.",
  },
  {
    title: "عدم اليأس من التوبة",
    description:
      "لا يجوز للإنسان أن يعتقد أن ذنوبه أكبر من مغفرة الله، بل عليه أن يبادر بالتوبة الصادقة.",
  },
  {
    title: "أهمية سؤال أهل العلم",
    description:
      "توضح القصة أثر العلم الصحيح في توجيه الناس، فقد كان جواب العالم سبباً في إرشاد الرجل إلى الطريق الصحيح.",
  },
  {
    title: "التوبة تحتاج إلى عمل وتغيير",
    description:
      "لم يكتفِ الرجل بالرغبة في التوبة، بل ترك أرضه واتجه إلى مكان يعينه على العبادة والطاعة.",
  },
  {
    title: "أثر البيئة والصحبة الصالحة",
    description:
      "اختيار الصحبة والبيئة التي تعين الإنسان على الخير من الأسباب المهمة للثبات على التوبة.",
  },
  {
    title: "الصدق في التوجه إلى الله",
    description:
      "قد يموت الإنسان قبل إتمام العمل، لكن صدق توبته وإقباله على الله من أعظم أسباب رحمته.",
  },
  {
    title: "خطر الفتوى بغير علم",
    description:
      "تبين القصة خطورة الكلام في أحكام الدين دون علم، وأهمية الرجوع إلى أهل العلم.",
  },
  {
    title: "المبادرة إلى التوبة",
    description:
      "لا ينبغي للإنسان أن يؤخر التوبة، فالموت قد يأتيه قبل أن يكمل ما بدأه.",
  },
];

export default function OneHundredKillersStoryPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8f6ef]">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#145c45] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/sunnah-stories"
            className="mb-8 inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#145c45]"
          >
            <span>→</span>
            العودة إلى قصص السنة
          </Link>

          <p className="mb-4 text-sm text-[#e2c58e]">
            قصص وعبر من السنة النبوية
          </p>

          <h1 className="mb-6 text-3xl font-bold leading-relaxed md:text-5xl">
            قصة الرجل الذي قتل مائة نفس
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
            قصة رجل عظيم الذنب، لم ييأس من رحمة الله،
            فصدق في توبته وسار في طريق العودة إلى الله.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح مسلم
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              التوبة والمغفرة
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              الرحمة الإلهية
            </span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-7 md:p-10">
          <h2 className="mb-5 text-2xl font-bold text-[#145c45]">
            مقدمة القصة
          </h2>

          <p className="text-base leading-9 text-gray-700">
            من أعظم القصص التي تبين سعة رحمة الله تعالى وقبوله
            توبة عباده، قصة رجل من بني إسرائيل قتل تسعاً وتسعين
            نفساً، ثم استيقظ قلبه وبدأ يبحث عن طريق التوبة
            والرجوع إلى الله. ولم يمنعه عظم ذنبه من أن يبدأ
            رحلة جديدة، فكان صدق توجهه إلى الله سبباً في نجاته.
          </p>

          <div className="mt-6 rounded-xl border-r-4 border-[#c5a66d] bg-[#f8f6ef] p-5">
            <p className="text-sm leading-8 text-gray-600">
              تعلمنا القصة أن باب التوبة مفتوح، وأن الإنسان
              مهما ابتعد عن طريق الحق يستطيع أن يعود إلى الله،
              إذا صدق في توبته وأخذ بأسباب التغيير.
            </p>
          </div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="mx-auto max-w-4xl px-6 pb-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#145c45]">
            أحداث القصة
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            مراحل القصة كما وردت في الحديث النبوي.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <article
              key={section.number}
              className="rounded-2xl border border-[#e9e5d9] bg-white p-7 md:p-9"
            >
              <div className="mb-5 flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ef] font-bold text-[#145c45]">
                  {section.number}
                </span>

                <h3 className="text-xl font-bold leading-8 text-[#145c45]">
                  {section.title}
                </h3>
              </div>

              <div className="space-y-4">
                {section.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-9 text-gray-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lessons */}
      <section className="bg-[#edf4ef] px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-medium text-[#c5a66d]">
              وقفات تربوية
            </p>

            <h2 className="text-3xl font-bold text-[#145c45]">
              الدروس والعبر المستفادة
            </h2>

            <p className="mt-3 text-sm text-gray-600">
              معانٍ إيمانية وتربوية نستفيد منها في حياتنا.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson, index) => (
              <article
                key={index}
                className="rounded-2xl border border-[#e3e9e2] bg-white p-6"
              >
                <span className="mb-4 block text-sm font-bold text-[#c5a66d]">
                  الدرس {index + 1}
                </span>

                <h3 className="mb-3 text-lg font-bold text-[#145c45]">
                  {lesson.title}
                </h3>

                <p className="text-sm leading-8 text-gray-600">
                  {lesson.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="rounded-2xl border border-[#e9e5d9] bg-white p-7 md:p-9">
          <h2 className="mb-5 text-2xl font-bold text-[#145c45]">
            مصادر القصة وتوثيقها
          </h2>

          <div className="space-y-4 text-sm leading-8 text-gray-700">
            <p>
              <strong>صحيح مسلم:</strong>
              {" "}كتاب التوبة، باب قبول توبة القاتل وإن كثر قتله،
              حديث رقم 2766.
            </p>

            <p>
              <strong>الراوي:</strong>
              {" "}أبو سعيد الخدري رضي الله عنه.
            </p>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs leading-7 text-gray-500">
              أُعد هذا المحتوى بصياغة تعليمية اعتماداً على معاني
              الرواية، وليس نقلاً حرفياً كاملاً لمتن الحديث.
              وقد تختلف بعض التفاصيل اللفظية بين الروايات.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-4xl rounded-2xl bg-[#145c45] px-7 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">
            هل انتهيت من قراءة القصة؟
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/75">
            انتقل إلى قصص أخرى من السنة النبوية،
            واكتشف المزيد من المعاني والدروس.
          </p>

          <Link
            href="/sunnah-stories"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-bold text-[#145c45] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
          >
            <span>→</span>
            العودة إلى قصص السنة
          </Link>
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