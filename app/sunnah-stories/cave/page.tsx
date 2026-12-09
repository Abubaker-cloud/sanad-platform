import Link from "next/link";
import Navbar from "@/components/Navbar";

const sections = [
  {
    number: "01",
    title: "اجتماع الرجال الثلاثة ودخولهم الغار",
    content: [
      "بينما كان ثلاثة رجال يمشون، أخذهم المطر، فلجؤوا إلى غار في جبل يحتمون فيه من المطر.",
      "فانحدرت صخرة من الجبل، فسدت مدخل الغار وأغلقت عليهم طريق الخروج، فلم يستطيعوا إزاحتها.",
      "فقال بعضهم لبعض: انظروا أعمالاً صالحة عملتموها ابتغاء وجه الله، فادعوا الله تعالى بها، لعل الله أن يفرج عنكم."
    ],
  },
  {
    number: "02",
    title: "الرجل الأول: بر الوالدين",
    content: [
      "كان للرجل الأول أبوان كبيران في السن، وكانت له زوجة وأطفال صغار، وكان يرعى الغنم، فإذا عاد إلى أهله حلب لهما اللبن.",
      "وكان يبدأ بوالديه فيسقيهما قبل أطفاله. وفي أحد الأيام ابتعد به المرعى، فلم يعد حتى المساء، وعندما وصل وجد والديه قد ناما.",
      "فحلب اللبن كعادته، وأتى به ووقف عند رأسيهما، وكره أن يوقظهما من نومهما، كما كره أن يسقي أطفاله قبلهما، وكان الصغار يبكون من الجوع عند قدميه.",
      "ظل على تلك الحال حتى طلع الفجر، ثم دعا الله متوسلاً إليه ببره لوالديه، سائلاً إياه أن يفرج عنهم إن كان قد فعل ذلك ابتغاء وجهه.",
      "ففرج الله عنهم جزءاً من الصخرة، حتى رأوا السماء، لكنهم لم يستطيعوا الخروج."
    ],
  },
  {
    number: "03",
    title: "الرجل الثاني: العفة وترك المعصية",
    content: [
      "كان للرجل الثاني ابنة عم يحبها حباً شديداً، وطلب منها أن تمكنه من نفسها، لكنها امتنعت.",
      "ثم أصابتها حاجة شديدة، فجاءت إليه تطلب المساعدة، فاشترط عليها أن تمكنه من نفسها مقابل مائة دينار.",
      "فتعب حتى جمع مائة دينار، ثم جاءها بها، فلما تمكن منها قالت له: يا عبد الله، اتق الله، ولا تفتح الخاتم إلا بحقه.",
      "فخاف الرجل من الله، وقام عنها وتركها، وترك لها المال الذي أعطاها إياه.",
      "ثم دعا الله متوسلاً إليه بهذا العمل، سائلاً إياه أن يفرج عنهم إن كان قد ترك المعصية ابتغاء وجهه.",
      "ففرج الله عنهم جزءاً آخر من الصخرة، لكنهم لم يستطيعوا الخروج."
    ],
  },
  {
    number: "04",
    title: "الرجل الثالث: حفظ حقوق الأجير",
    content: [
      "أما الرجل الثالث، فقد استأجر أجيراً مقابل مقدار من الأرز، فلما انتهى الأجير من عمله طلب أجره، فعرض عليه الرجل أجره، لكنه تركه ولم يأخذه.",
      "فقام صاحب العمل بزراعة ذلك الأجر وتنميته، حتى تكاثر وأصبح منه بقر ورعاتها.",
      "وبعد مدة جاء الأجير يطلب حقه، فقال له صاحب العمل: اذهب إلى تلك البقر ورعاتها وخذها.",
      "ظن الأجير أن الرجل يسخر منه، فقال له: اتق الله ولا تستهزئ بي. فأكد له صاحب العمل أنه لا يسخر منه، وأن جميع ذلك حقه.",
      "فأخذ الأجير البقر ورعاتها وانصرف بها.",
      "ثم دعا الرجل الثالث الله متوسلاً إليه بحفظه حق الأجير وأدائه إليه، سائلاً إياه أن يفرج عنهم إن كان قد فعل ذلك ابتغاء وجهه.",
      "ففرج الله عنهم ما بقي من الصخرة، وخرج الرجال الثلاثة من الغار."
    ],
  },
];

const lessons = [
  {
    title: "الإخلاص لله تعالى",
    description:
      "تظهر القصة عظمة الإخلاص، وأن العمل الصالح الذي يقصد به العبد وجه الله له شأن عظيم.",
  },
  {
    title: "فضل بر الوالدين",
    description:
      "بر الوالدين والإحسان إليهما من أعظم الأعمال الصالحة، ومن صور البر رعايتهما والإحسان إليهما.",
  },
  {
    title: "العفة ومراقبة الله",
    description:
      "من أعظم صور التقوى أن يترك الإنسان المعصية مع قدرته عليها، خوفاً من الله وابتغاء مرضاته.",
  },
  {
    title: "أداء الأمانة وحفظ الحقوق",
    description:
      "توضح القصة أهمية حفظ حقوق الآخرين، وعدم التفريط في أموالهم، وأداء الأمانات كاملة.",
  },
  {
    title: "التوسل بصالح الأعمال",
    description:
      "تدل القصة على مشروعية دعاء الله تعالى والتوسل إليه بعمل صالح أخلص فيه العبد لربه.",
  },
  {
    title: "الفرج بعد الشدة",
    description:
      "مهما اشتدت المحن وضاقت الأسباب، فإن الله قادر على تفريج الكرب وفتح أبواب النجاة.",
  },
];

export default function CaveStoryPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#f8f6ef]">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="bg-[#145c45] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <Link
            href="/sunnah-stories"
            className="mb-8 inline-flex rounded-full border border-white/30 px-5 py-2.5 text-sm text-white transition hover:bg-white hover:text-[#145c45]"
          >
            العودة إلى قصص السنة
          </Link>

          <p className="mb-4 text-sm text-[#e2c58e]">
            قصص وعبر من السنة النبوية
          </p>

          <h1 className="mb-6 text-3xl font-bold leading-relaxed md:text-5xl">
            قصة أصحاب الغار الثلاثة
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
            ثلاثة رجال أغلقت عليهم صخرة باب الغار، فلم يجدوا
            وسيلة للنجاة إلا أن يتوجهوا إلى الله بصالح أعمالهم.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح البخاري
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح مسلم
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              بر الوالدين والعفة والأمانة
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
            من القصص العظيمة التي وردت في السنة النبوية قصة
            ثلاثة رجال حُبسوا داخل غار بعد أن أغلقت صخرة مدخله،
            فلم يجدوا وسيلة للخروج. فتوجهوا إلى الله تعالى
            بأعمال صالحة أخلصوا فيها له، رجاء أن يجعلها سبباً
            في تفريج كربهم ونجاتهم.
          </p>

          <div className="mt-6 rounded-xl border-r-4 border-[#c5a66d] bg-[#f8f6ef] p-5">
            <p className="text-sm leading-8 text-gray-600">
              تعلمنا هذه القصة أن الإخلاص يظهر في مواقف الحياة:
              في تعامل الإنسان مع والديه، وفي مقاومة الشهوات،
              وفي حفظ حقوق الآخرين.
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
            عرض تعليمي لأحداث القصة اعتماداً على الروايات الصحيحة.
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
              <strong>صحيح البخاري:</strong>
              {" "}كتاب الإجارة، حديث رقم 2272.
            </p>

            <p>
              <strong>صحيح البخاري:</strong>
              {" "}كتاب أحاديث الأنبياء، حديث رقم 3465.
            </p>

            <p>
              <strong>صحيح مسلم:</strong>
              {" "}كتاب الذكر والدعاء والتوبة والاستغفار،
              حديث رقم 2743.
            </p>

            <p>
              <strong>الراوي:</strong>
              {" "}عبد الله بن عمر رضي الله عنهما.
            </p>

          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs leading-7 text-gray-500">
              أُعد هذا المحتوى بصياغة تعليمية اعتماداً على معاني
              الروايات، وليس نقلاً حرفياً كاملاً لمتن الحديث.
              وقد روعي في سرد مبلغ الرجل الثاني اعتماد رواية
              صحيح مسلم المذكورة في التوثيق.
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