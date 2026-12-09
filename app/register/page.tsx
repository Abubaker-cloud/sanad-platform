"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (data.session) {
        setSuccess(true);
        setMessage("تم إنشاء حسابك بنجاح. مرحباً بك في سَنَد.");

        router.push("/");
        router.refresh();
        return;
      }

      setSuccess(true);
      setMessage(
        "تم إنشاء الحساب. يرجى التحقق من بريدك الإلكتروني لتأكيد التسجيل."
      );
    } catch {
      setMessage("حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-4 py-12"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-center text-3xl font-bold text-[#145c45]">
          إنشاء حساب
        </h1>

        <p className="mb-8 text-center text-sm text-gray-500">
          انضم إلى منصة سَنَد وابدأ رحلتك العلمية
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              الاسم الكامل
            </label>

            <input
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#145c45]"
              placeholder="أدخل اسمك"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#145c45]"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              كلمة المرور
            </label>

            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#145c45]"
              placeholder="8 أحرف على الأقل"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#145c45] py-3 font-semibold text-white transition hover:bg-[#104a38] disabled:opacity-60"
          >
            {loading ? "جارٍ إنشاء الحساب..." : "إنشاء حساب"}
          </button>
        </form>

        {message && (
          <p
            role="status"
            className={`mt-5 text-center text-sm ${
              success ? "text-[#145c45]" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          لديك حساب بالفعل؟{" "}
          <Link href="/login" className="font-semibold text-[#145c45]">
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </main>
  );
}