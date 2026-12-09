import Link from "next/link";
import Navbar from "@/components/Navbar";

const sections = [
  {
    number: "01",
    title: "جريج العابد ونداء أمه",
    content: [
      "كان جريج رجلاً عابداً من بني إسرائيل، وكان قد اتخذ صومعة يتعبد فيها، ويقضي وقته في الصلاة والعبادة.",
      "وفي يوم من الأيام جاءت أمه إليه وهو يصلي، فنادته: يا جريج! فتساءل في نفسه: يا رب، أمي وصلاتي؟ ثم أقبل على صلاته ولم يجبها.",
      "ثم جاءت إليه في اليوم التالي وهو يصلي، فنادته مرة أخرى، فوقع في الحيرة نفسها، واستمر في صلاته.",
      "وفي اليوم الثالث جاءت أمه ونادته، فكرر ما فعله في المرتين السابقتين ولم يجبها.",
      "عندها دعت عليه أمه، فقالت: اللهم لا تمته حتى تريه وجوه المومسات.",
      "وهكذا بدأت محنة جريج، بعد أن اجتمع عليه ابتلاء العبادة وحق أمه.",
    ],
  },
  {
    number: "02",
    title: "المرأة التي أرادت فتنة جريج",
    content: [
      "تذاكر بنو إسرائيل جريجاً وعبادته، وأصبحوا يتحدثون عن صلاحه وعبادته.",
      "وكانت بينهم امرأة بغي، معروفة بجمالها، فقالت لهم إنها تستطيع أن تفتن جريجاً.",
      "فتعرضت له وحاولت أن توقعه في الفاحشة، لكنه لم يلتفت إليها ولم تستطع التأثير عليه.",
      "فلما فشلت في إغوائه، ذهبت إلى راعٍ كان يأوي إلى صومعة جريج، فمكّنته من نفسها، فوقع عليها، فحملت منه.",
      "وبعد أن ولدت غلاماً، نسبت الطفل إلى جريج، وادعت أنه أبوه.",
    ],
  },
  {
    number: "03",
    title: "اتهام جريج وهدم صومعته",
    content: [
      "انتشر خبر المرأة بين بني إسرائيل، وصدق كثير من الناس اتهامها.",
      "فجاءوا إلى جريج غاضبين، وأنزلوه من صومعته، وهدموا صومعته، وأخذوا يضربونه.",
      "تعجب جريج من فعلهم، وسألهم: ما شأنكم؟",
      "فقالوا له إنك زنيت بهذه المرأة، فولدت منك هذا الغلام.",
      "فلم يستسلم جريج للاتهام، بل طلب منهم أن يأتوا بالغلام.",
    ],
  },
  {
    number: "04",
    title: "صلاة جريج وظهور الحقيقة",
    content: [
      "طلب جريج من الناس أن يتركوه حتى يصلي، فتوضأ وصلى.",
      "ثم انصرف من صلاته، وتوجه إلى الغلام، فطعن في بطنه وقال: يا غلام، من أبوك؟",
      "وكان الطفل رضيعاً في المهد، لا يتكلم عادةً مثل الكبار، لكن الله تعالى أنطقه ليظهر الحقيقة.",
      "فقال الغلام: فلان الراعي.",
      "وهكذا ظهرت براءة جريج أمام الناس، وانكشف كذب المرأة، وعلموا أن الغلام ابن الراعي وليس ابن جريج.",
    ],
  },
  {
    number: "05",
    title: "ظهور براءة جريج وإعادة بناء الصومعة",
    content: [
      "لما سمع الناس كلام الغلام، أدركوا أنهم ظلموا جريجاً، وأن اتهامهم له كان باطلاً.",
      "فأقبلوا عليه يقبلونه ويتمسحون به، بعد أن كانوا يضربونه ويهدمون صومعته.",
      "ثم عرضوا عليه أن يعيدوا بناء صومعته من ذهب، تعويضاً له عما هدموه.",
      "لكنه رفض ذلك، وقال: لا، أعيدوها من طين كما كانت.",
      "فأعادوا بناءها من الطين كما كانت من قبل، وخرج جريج من المحنة وقد أظهر الله براءته.",
    ],
  },
];

const lessons = [
  {
    title: "عظم حق الوالدين",
    description:
      "تؤكد القصة عظم حق الأم، وقد استنبط العلماء منها أن إجابة الأم وبرها مقدمان على الاستمرار في صلاة النافلة عند تعارضهما، مع مراعاة تفاصيل الحال.",
  },
  {
    title: "التوازن بين العبادة والحقوق",
    description:
      "المسلم يجمع بين عبادة الله وأداء حقوق الناس، ولا يجعل أحد الأمرين سبباً في إهمال الآخر.",
  },
  {
    title: "خطورة الفتنة والإغواء",
    description:
      "تظهر القصة خطر محاولة إيقاع الآخرين في المعصية، وما قد يترتب على ذلك من ظلم واتهام باطل.",
  },
  {
    title: "حرمة اتهام الأبرياء",
    description:
      "لا يجوز اتهام الناس بالفاحشة دون بينة، فالأعراض من أعظم الحقوق التي يجب صيانتها.",
  },
  {
    title: "الصبر عند الابتلاء",
    description:
      "قد يتعرض الإنسان للظلم والاتهام الباطل، وعليه أن يصبر ويلجأ إلى الله.",
  },
  {
    title: "قدرة الله على إظهار الحق",
    description:
      "أنطق الله الرضيع ليكشف الحقيقة، وفي ذلك دليل على قدرة الله تعالى على كل شيء.",
  },
  {
    title: "عدم الاغترار بالمظاهر",
    description:
      "لا يجوز بناء الأحكام على الظنون والاتهامات، بل يجب التثبت قبل الحكم على الآخرين.",
  },
  {
    title: "التواضع والزهد",
    description:
      "رفض جريج بناء صومعته من الذهب، واختار أن تعود كما كانت من الطين.",
  },
];

export default function JuraijStoryPage() {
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
            قصة جُريج العابد
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
            قصة العابد الذي تعرض لابتلاء عظيم، واتُّهم ظلماً،
            فأظهر الله براءته بآية عظيمة.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح البخاري
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح مسلم
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              بر الوالدين والصبر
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
            من القصص العظيمة التي أخبرنا بها النبي ﷺ قصة رجل
            صالح من بني إسرائيل يُقال له جريج، كان كثير العبادة،
            وقد اتخذ مكاناً مرتفعاً يعتزل فيه الناس ويتفرغ للعبادة.
            لكنه تعرض لابتلاء شديد، إذ اتُّهم بالفاحشة ظلماً،
            حتى أظهر الله براءته وأنطق رضيعاً ليكشف الحقيقة.
          </p>

          <div className="mt-6 rounded-xl border-r-4 border-[#c5a66d] bg-[#f8f6ef] p-5">
            <p className="text-sm leading-8 text-gray-600">
              تعلمنا القصة أن صلاح الإنسان لا يمنع وقوع الابتلاء
              عليه، وأن الحق قد يظهر بعد شدة الظلم، وأن الله
              سبحانه قادر على كشف الحقيقة بطرق لا تخطر على البال.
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
              <strong>صحيح البخاري:</strong>
              {" "}كتاب أحاديث الأنبياء، حديث رقم 3436،
              وله روايات في مواضع أخرى.
            </p>

            <p>
              <strong>صحيح مسلم:</strong>
              {" "}كتاب البر والصلة والآداب، حديث رقم 2550.
            </p>

            <p>
              <strong>الراوي:</strong>
              {" "}أبو هريرة رضي الله عنه.
            </p>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs leading-7 text-gray-500">
              أُعد هذا المحتوى بصياغة تعليمية اعتماداً على معاني
              الرواية، وليس نقلاً حرفياً كاملاً لمتن الحديث.
              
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