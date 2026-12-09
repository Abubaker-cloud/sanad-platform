import Link from "next/link";
import Navbar from "@/components/Navbar";

const sections = [
  {
    number: "01",
    title: "الرجال الثلاثة وابتلاؤهم",
    content: [
      "يخبرنا النبي ﷺ عن ثلاثة رجال من بني إسرائيل: أبرص، وأقرع، وأعمى. وكان كل واحد منهم يعاني من ابتلاء مختلف؛ فالأبرص كان الناس ينفرون منه بسبب البرص، والأقرع كان يعاني من ذهاب شعر رأسه، أما الثالث فكان فاقداً للبصر.",
      "فأراد الله تعالى أن يبتليهم، فأرسل إليهم مَلَكاً، وجعل لكل واحد منهم فرصة ليتغير حاله من المرض والفقر إلى الصحة والغنى.",
      "وكان هذا الابتلاء بداية اختبار سيكشف حقيقة شكر كل واحد منهم، وهل سيتذكر فضل الله عليه بعد أن تتغير حياته.",
    ],
  },
  {
    number: "02",
    title: "شفاء الأبرص ورزقه",
    content: [
      "أتى المَلَك الرجل الأبرص، فسأله عن أحب الأشياء إليه، فقال إنه يتمنى لوناً حسناً وجلداً حسناً، وأن يذهب عنه المرض الذي جعل الناس ينفرون منه.",
      "فمسحه المَلَك، فذهب عنه البرص، وأصبح ذا لون حسن وجلد حسن.",
      "ثم سأله عن أحب الأموال إليه، وجاء في الرواية شكٌّ في تعيين أي الرجلين اختار الإبل وأيهما اختار البقر. ثم أُعطي الأبرص ناقة عشراء، وهي الناقة الحامل، ودعا له المَلَك بالبركة فيها.",
      "وهكذا انتقل الرجل من المرض والفقر إلى الصحة والرزق، وأصبحت لديه بداية نعمة عظيمة.",
    ],
  },
  {
    number: "03",
    title: "شفاء الأقرع ورزقه",
    content: [
      "ثم أتى المَلَك الرجل الأقرع، فسأله عن أحب الأشياء إليه، فقال إنه يتمنى شعراً حسناً، وأن يذهب عنه الصلع الذي كان يعاني منه.",
      "فمسحه المَلَك، فذهب عنه ما كان به، وأُعطي شعراً حسناً.",
      "ثم سأله عن أحب الأموال إليه، وورد في الرواية ذكر البقر، مع وجود شك في تعيين تفضيل الإبل والبقر بين الرجلين في بعض ألفاظ الحديث. وأُعطي بقرة حاملاً، ودعا له المَلَك بالبركة فيها.",
      "وهكذا تغير حاله، وانتقل من الابتلاء والفقر إلى الصحة والمال.",
    ],
  },
  {
    number: "04",
    title: "شفاء الأعمى ورزقه بالغنم",
    content: [
      "ثم أتى المَلَك الرجل الأعمى، فسأله عن أحب الأشياء إليه، فقال إنه يتمنى أن يرد الله إليه بصره حتى يستطيع رؤية الناس.",
      "فمسحه المَلَك، فرد الله إليه بصره، فأصبح مبصراً بعد أن كان أعمى.",
      "ثم سأله عن أحب الأموال إليه، فقال: الغنم. فأُعطي شاة والداً؛ أي شاة قد ولدت، ودعا له المَلَك بالبركة فيها.",
      "وهكذا نال الرجل نعمة البصر بعد فقدها، ورزقه الله المال بعد الفقر.",
    ],
  },
  {
    number: "05",
    title: "تكاثر الأموال واتساع الأرزاق",
    content: [
      "بارك الله تعالى في أموال الرجال الثلاثة، ونمت مواشيهم وتكاثرت.",
      "فأصبح للأبرص وادٍ من الإبل، وللأقرع وادٍ من البقر، وللأعمى وادٍ من الغنم.",
      "وبعد أن كانوا يعانون من المرض والفقر، أصبح لكل واحد منهم مال كثير ورزق واسع.",
      "لكن القصة لم تنته عند حصولهم على المال والصحة؛ فقد جاء وقت الاختبار الحقيقي، ليظهر من يشكر النعمة ومن يجحدها.",
    ],
  },
  {
    number: "06",
    title: "اختبار الأبرص وظهور الجحود",
    content: [
      "عاد المَلَك إلى الرجل الأبرص في صورته وهيئته القديمة، أي في صورة رجل أبرص فقير، وقال له إنه مسكين وابن سبيل، وقد انقطعت به أسباب السفر، ولا يستطيع مواصلة طريقه إلا بمساعدة الله ثم مساعدته.",
      "وطلب منه بعيراً يستعين به في سفره.",
      "لكن الرجل رفض مساعدته، واعتذر بأن عليه حقوقاً والتزامات كثيرة.",
      "فذكّره المَلَك بحاله القديمة، وذكّره بأنه كان أبرص ينفر منه الناس وفقيراً، ثم أنعم الله عليه بالصحة والمال.",
      "فأنكر الرجل ذلك، وقال إنه ورث هذه الأموال عن آبائه وأجداده.",
      "فقال له المَلَك: إن كنت كاذباً، فليُعدك الله إلى ما كنت عليه.",
    ],
  },
  {
    number: "07",
    title: "اختبار الأقرع وظهور الجحود",
    content: [
      "ثم أتى المَلَك الرجل الأقرع في صورته القديمة، وطلب منه المساعدة، كما طلب من صاحبه.",
      "وذكّره بحاله السابقة، وكيف كان يعاني من الصلع والفقر، ثم أنعم الله عليه بالشعر الحسن والمال الكثير.",
      "لكن الرجل أنكر النعمة، وادعى أنه ورث المال عن آبائه وأجداده، ورفض إعطاء المَلَك شيئاً.",
      "فقال له المَلَك: إن كنت كاذباً، فليُعدك الله إلى ما كنت عليه.",
    ],
  },
  {
    number: "08",
    title: "اختبار الأعمى وصدق الشكر",
    content: [
      "ثم أتى المَلَك الرجل الأعمى في صورته وهيئته القديمة، وقال له إنه مسكين وابن سبيل، وقد انقطعت به أسباب السفر، وطلب منه شاة واحدة يستعين بها في طريقه.",
      "فكان موقف الأعمى مختلفاً تماماً عن صاحبيه.",
      "لم ينكر حاله السابقة، ولم ينس فضل الله عليه، بل قال إنه كان أعمى فرد الله إليه بصره، وكان فقيراً فأغناه الله.",
      "ثم قال: خذ ما شئت، فوالله لا أجهدك اليوم بشيء أخذته لله.",
      "ومعنى «لا أجهدك»: لا أشق عليك في رد شيء تأخذه من مالي، ما دمت تأخذه ابتغاء وجه الله.",
      "عندها كشف المَلَك عن حقيقة الأمر، وأخبره أنه مَلَك، وأن الله قد رضي عنه وسخط على صاحبيه.",
      "وهكذا ظهر الفرق بين الرجال الثلاثة؛ فالأبرص والأقرع أنكرا النعمة وجحدا فضل الله، أما الأعمى فتذكر حاله السابقة وشكر الله على ما أنعم به عليه.",
    ],
  },
];

const lessons = [
  {
    title: "النعم ابتلاء من الله",
    description:
      "الصحة والمال وسائر النعم ليست مجرد متع في الحياة، بل هي اختبارات يُمتحن بها الإنسان.",
  },
  {
    title: "شكر النعمة والاعتراف بفضل الله",
    description:
      "ينبغي للمسلم أن ينسب الفضل إلى الله، وأن يعترف بنعمه ويشكره عليها.",
  },
  {
    title: "خطورة جحود النعمة",
    description:
      "من الخطأ أن ينسى الإنسان فضل الله عليه، أو يتكبر بما آتاه الله من مال وصحة.",
  },
  {
    title: "تذكر الماضي",
    description:
      "تذكر الإنسان لحاله قبل النعمة يعينه على التواضع والشكر، ويمنعه من الغرور.",
  },
  {
    title: "شكر النعمة بالبذل والإحسان",
    description:
      "من صور شكر النعمة البذل والعطاء ومساعدة المحتاج إذا استطاع الإنسان ذلك.",
  },
  {
    title: "المال والصحة مسؤولية",
    description:
      "ما يملكه الإنسان من مال أو صحة أمانة وابتلاء، وينبغي أن يستعمله فيما يرضي الله.",
  },
];

export default function ThreeMenStoryPage() {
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
            قصة الأبرص والأقرع والأعمى
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/80">
            ثلاثة رجال تغيرت أحوالهم من المرض والفقر إلى الصحة
            والغنى، ثم جاءهم الاختبار الذي كشف حقيقة الشكر والجحود.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح البخاري
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              صحيح مسلم
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              الشكر والابتلاء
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
            من القصص العظيمة التي أخبرنا بها النبي ﷺ قصة ثلاثة
            رجال من بني إسرائيل: رجل أبرص، ورجل أقرع، ورجل أعمى.
            ابتلاهم الله في أجسادهم وأحوالهم، ثم أنعم عليهم بالشفاء
            والمال، وبعد ذلك اختبرهم ليظهر موقف كل واحد منهم
            من النعمة التي أنعم الله بها عليه.
          </p>

          <div className="mt-6 rounded-xl border-r-4 border-[#c5a66d] bg-[#f8f6ef] p-5">
            <p className="text-sm leading-8 text-gray-600">
              ليست العبرة في مقدار ما يملكه الإنسان، وإنما في
              موقفه من النعمة: هل يشكر الله عليها ويعترف بفضله،
              أم ينسى المنعم ويجحد إحسانه؟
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
              {" "}كتاب أحاديث الأنبياء، حديث رقم 3464.
            </p>

            <p>
              <strong>صحيح مسلم:</strong>
              {" "}كتاب الزهد والرقائق، حديث رقم 2964.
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
              وقد تختلف بعض التفاصيل اللفظية بين روايات الحديث.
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
