"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const navigation = [
  { name: "المكتبة العلمية", href: "/library" },
  { name: "قصص القرآن", href: "/quran-stories" },
  { name: "قصص السنة", href: "/sunnah-stories" },
  { name: "ساهم في تطوير سَنَد", href: "/feedback" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  const visibleLinks = navigation.filter(
    (item) => item.href !== pathname
  );

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
        setAuthLoading(false);
      }
    );

    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
      setAuthLoading(false);
    }

    getUser();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setAccountOpen(false);
    setIsOpen(false);

    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
      return;
    }

    setUser(null);
    router.push("/login");
    router.refresh();
  }

  function closeMenus() {
    setIsOpen(false);
    setAccountOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e5d9] bg-white">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="text-3xl font-bold text-[#145c45]"
        >
          سَنَد
          <span className="mr-2 text-xs font-normal text-[#c5a66d]">
            SANAD
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <Link
            href="/"
            className={
              pathname === "/"
                ? "font-bold text-[#145c45]"
                : "text-gray-600 transition hover:text-[#145c45]"
            }
          >
            الرئيسية
          </Link>

          {visibleLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname.startsWith(item.href)
                  ? "font-bold text-[#145c45]"
                  : item.href === "/feedback"
                    ? "font-semibold text-[#c5a66d] transition hover:text-[#145c45]"
                    : "text-gray-600 transition hover:text-[#145c45]"
              }
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Account Circle + Mobile Menu */}
        <div className="flex items-center gap-3">
          {!authLoading && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(!accountOpen);
                  setIsOpen(false);
                }}
                aria-label="قائمة الحساب"
                aria-expanded={accountOpen}
                className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition ${
                  accountOpen || pathname === "/profile"
                    ? "border-[#145c45] bg-[#edf4ef] text-[#145c45]"
                    : "border-[#e9e5d9] bg-white text-gray-600 hover:border-[#145c45] hover:bg-[#edf4ef] hover:text-[#145c45]"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                </svg>
              </button>

              {/* Account Dropdown */}
              {accountOpen && (
                <>
                  <button
                    type="button"
                    aria-label="إغلاق القائمة"
                    onClick={() => setAccountOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div className="absolute left-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-xl border border-[#e9e5d9] bg-white shadow-xl">
                    <div className="border-b border-gray-100 bg-[#f8f6ef] px-4 py-4">
                      <p className="font-bold text-[#145c45]">
                        {user ? "حسابي" : "مرحباً بك في سَنَد"}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {user?.email || "سجّل الدخول لمتابعة رحلتك"}
                      </p>
                    </div>

                    {user ? (
                      <div className="p-2">
                        <Link
                          href="/profile"
                          onClick={closeMenus}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 transition hover:bg-[#edf4ef] hover:text-[#145c45]"
                        >
                          <span>👤</span>
                          الملف الشخصي
                        </Link>

                        <Link
                          href="/feedback"
                          onClick={closeMenus}
                          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 transition hover:bg-[#edf4ef] hover:text-[#145c45]"
                        >
                          <span>🌿</span>
                          ساهم في تطوير سَنَد
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          disabled={loggingOut}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-right text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          <span>↪</span>
                          {loggingOut
                            ? "جارٍ تسجيل الخروج..."
                            : "تسجيل الخروج"}
                        </button>
                      </div>
                    ) : (
                      <div className="p-3">
                        <Link
                          href="/login"
                          onClick={closeMenus}
                          className="mb-2 block rounded-lg bg-[#145c45] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#103f30]"
                        >
                          تسجيل الدخول
                        </Link>

                        <Link
                          href="/register"
                          onClick={closeMenus}
                          className="block rounded-lg border border-[#145c45] px-4 py-3 text-center text-sm font-semibold text-[#145c45] transition hover:bg-[#edf4ef]"
                        >
                          إنشاء حساب جديد
                        </Link>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(!isOpen);
              setAccountOpen(false);
            }}
            aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e9e5d9] text-2xl text-[#145c45] transition hover:bg-[#edf4ef] md:hidden"
          >
            {isOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="border-t border-[#e9e5d9] bg-white px-6 py-3 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            <Link
              href="/"
              onClick={closeMenus}
              className={`border-b border-gray-100 py-4 text-sm ${
                pathname === "/"
                  ? "font-bold text-[#145c45]"
                  : "text-gray-600"
              }`}
            >
              الرئيسية
            </Link>

            {visibleLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                className={`border-b border-gray-100 py-4 text-sm ${
                  pathname.startsWith(item.href)
                    ? "font-bold text-[#145c45]"
                    : item.href === "/feedback"
                      ? "font-semibold text-[#c5a66d]"
                      : "text-gray-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}