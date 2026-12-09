"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Feedback = {
  id: string;
  type: string;
  title: string;
  message: string;
  status: string;
  created_at: string;
};

const feedbackTypes = [
  { value: "feature", label: "اقتراح ميزة جديدة" },
  { value: "improvement", label: "تحسين أو تطوير" },
  { value: "bug", label: "الإبلاغ عن مشكلة تقنية" },
  { value: "content", label: "اقتراح محتوى علمي" },
  { value: "other", label: "أخرى" },
];

const statusLabels: Record<string, string> = {
  new: "جديد",
  reviewing: "قيد المراجعة",
  planned: "مخطط للتنفيذ",
  implemented: "تم التنفيذ",
  rejected: "لم يُعتمد",
};

export default function FeedbackPage() {
  const supabase = createClient();
  const router = useRouter();

  const [userId, setUserId] = useState("");
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [type, setType] = useState("feature");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFeedback() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        setError("تعذر تحميل مشاركاتك حالياً.");
      } else {
        setFeedbacks(data || []);
      }

      setLoading(false);
    }

    loadFeedback();
  }, [router, supabase]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!userId || !title.trim() || !message.trim()) {
      setError("يرجى تعبئة جميع الحقول المطلوبة.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess(false);

    const { data, error } = await supabase
      .from("feedback")
      .insert({
        user_id: userId,
        type,
        title: title.trim(),
        message: message.trim(),
      })
      .select()
      .single();

    if (error) {
      setError("تعذر إرسال مشاركتك. حاول مرة أخرى.");
      setSubmitting(false);
      return;
    }

    setFeedbacks((previous) => [data, ...previous]);
    setTitle("");
    setMessage("");
    setType("feature");
    setSuccess(true);
    setSubmitting(false);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f8f6ef] flex items-center justify-center">
        <p className="text-[#145c45]">جاري تحميل الصفحة...</p>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f8f6ef] px-4 py-12"
    >
      <div className="max-w-3xl mx-auto">

        <Link
          href="/"
          className="text-[#145c45] hover:underline text-sm"
        >
          ← العودة إلى الرئيسية
        </Link>

        <div className="text-center mt-10 mb-10">
          <div className="text-4xl mb-4">🌿</div>

          <h1 className="text-3xl font-bold text-[#145c45]">
            ساهم في تطوير سَنَد
          </h1>

          <p className="text-gray-600 mt-4 leading-8">
            رأيك يساهم في تحسين المنصة وتطوير تجربة التعلم
            وخدمة طلاب العلم.
          </p>
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                نوع المشاركة
              </label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#145c45]"
              >
                {feedbackTypes.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                عنوان المشاركة
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={120}
                placeholder="مثلاً: إضافة خاصية حفظ الملاحظات"
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#145c45]"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-800 mb-2">
                التفاصيل
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                maxLength={3000}
                rows={6}
                placeholder="اكتب اقتراحك أو ملاحظتك بالتفصيل..."
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#145c45] resize-y"
              />

              <p className="text-xs text-gray-400 mt-1">
                {message.length}/3000
              </p>
            </div>

            {error && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            {success && (
              <p className="text-green-700 text-sm bg-green-50 p-3 rounded-lg">
                تم إرسال مشاركتك بنجاح. شكراً لمساهمتك في تطوير سَنَد 🌿
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#145c45] hover:bg-[#103f30] disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition"
            >
              {submitting ? "جاري الإرسال..." : "إرسال المشاركة"}
            </button>

          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[#145c45] mb-5">
            مشاركاتي السابقة
          </h2>

          {feedbacks.length === 0 ? (
            <div className="bg-white rounded-xl p-6 text-center text-gray-500">
              لم ترسل أي مشاركات حتى الآن.
            </div>
          ) : (
            <div className="space-y-4">
              {feedbacks.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl p-5 border border-gray-100"
                >
                  <div className="flex justify-between gap-3 flex-wrap">
                    <h3 className="font-bold text-gray-800">
                      {item.title}
                    </h3>

                    <span className="text-sm text-[#145c45] bg-green-50 px-3 py-1 rounded-full">
                      {statusLabels[item.status] || item.status}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mt-3 leading-7">
                    {item.message}
                  </p>

                  <p className="text-xs text-gray-400 mt-4">
                    {new Date(item.created_at).toLocaleDateString("ar")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="text-center text-sm text-gray-500 mt-10 leading-7">
          تخضع جميع المشاركات للمراجعة، ولا يعني إرسال الاقتراح
          بالضرورة اعتماده أو تنفيذه.
        </p>

      </div>
    </main>
  );
}
