"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/client";

import { seerahSeries } from "@/data/seerah";
import { hadithSeries } from "@/data/hadith";
import { aqeedahSeries } from "@/data/aqeedah";
import { fiqhSeries } from "@/data/fiqh";

type SeriesRecord = {
  id: string;
  title: string;
  instructor: string;
  total_lessons: number;
};

type Enrollment = {
  series_id: string;
  enrolled_at: string;
};

type ProgressRecord = {
  lesson_id: string;
  completed: boolean;
  last_position_seconds: number;
  updated_at: string;
};

type LessonInfo = {
  title: string;
  videoId: string;
};

const localSeries: Record<string, LessonInfo[]> = {
  "1": seerahSeries.sections.flatMap((section) => section.lessons),
  "2": hadithSeries.sections.flatMap((section) => section.lessons),
  "3": aqeedahSeries.sections.flatMap((section) => section.lessons),
  "4": fiqhSeries.sections.flatMap((section) => section.lessons),
};

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [series, setSeries] = useState<SeriesRecord[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [progress, setProgress] = useState<ProgressRecord[]>([]);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const supabase = createClient();

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (!active) return;

        if (authError || !user) {
          window.location.href = "/login";
          return;
        }

        setEmail(user.email ?? "");

        const { data: profile, error: profileError } =
          await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError) throw profileError;

        if (!active) return;

        setFullName(
          profile?.full_name ||
            user.user_metadata?.full_name ||
            "طالب العلم"
        );

        const { data: enrollmentData, error: enrollmentError } =
          await supabase
            .from("series_enrollments")
            .select("series_id, enrolled_at")
            .eq("user_id", user.id)
            .order("enrolled_at", { ascending: false });

        if (enrollmentError) throw enrollmentError;

        if (!active) return;

        const studentEnrollments = enrollmentData ?? [];

        setEnrollments(studentEnrollments);

        const seriesIds = studentEnrollments.map(
          (item) => item.series_id
        );

        if (seriesIds.length === 0) {
          setSeries([]);
          setProgress([]);
          return;
        }

        const { data: seriesData, error: seriesError } =
          await supabase
            .from("series")
            .select("id, title, instructor, total_lessons")
            .in("id", seriesIds);

        if (seriesError) throw seriesError;

        if (!active) return;

        setSeries(seriesData ?? []);

        const { data: progressData, error: progressError } =
          await supabase
            .from("lesson_progress")
            .select(
              "lesson_id, completed, last_position_seconds, updated_at"
            )
            .eq("user_id", user.id);

        if (progressError) throw progressError;

        if (!active) return;

        setProgress(progressData ?? []);
      } catch (err) {
        console.error("Profile loading error:", err);

        if (active) {
          setError("تعذر تحميل بيانات حسابك. حاول تحديث الصفحة.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const completedLessons = progress.filter(
    (item) => item.completed
  ).length;

  const totalLessons = series.reduce(
    (total, item) => total + item.total_lessons,
    0
  );

  const overallPercentage =
    totalLessons > 0
      ? Math.min(
          100,
          Math.round((completedLessons / totalLessons) * 100)
        )
      : 0;

  // آخر نشاط ضمن السلاسل التي التحق بها الطالب
  const enrolledSeriesIds = new Set(
    enrollments.map((item) => String(item.series_id))
  );

  const lastProgress = [...progress]
    .filter((item) => {
      const currentSeriesId = item.lesson_id.split(":")[0];

      return enrolledSeriesIds.has(currentSeriesId);
    })
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() -
        new Date(a.updated_at).getTime()
    )[0];

  const lastLessonParts = lastProgress?.lesson_id.split(":");

  const lastSeriesId = lastLessonParts?.[0];
  const lastVideoId = lastLessonParts?.[1];

  function getSeriesProgress(seriesId: string) {
    const seriesProgress = progress.filter((item) =>
      item.lesson_id.startsWith(`${seriesId}:`)
    );

    return {
      completed: seriesProgress.filter(
        (item) => item.completed
      ).length,
    };
  }

  function getLastLessonTitle(lessonId: string) {
    const [currentSeriesId, videoId] = lessonId.split(":");

    const lesson = localSeries[currentSeriesId]?.find(
      (item) => item.videoId === videoId
    );

    return lesson?.title ?? "الدرس الذي شاهدته";
  }

  function getLastLessonUrl(seriesId: string) {
    const latestRecord = [...progress]
      .filter((item) =>
        item.lesson_id.startsWith(`${seriesId}:`)
      )
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      )[0];

    if (!latestRecord) {
      return `/series/${seriesId}`;
    }

    const videoId = latestRecord.lesson_id.split(":")[1];

    return `/series/${seriesId}?lesson=${encodeURIComponent(videoId)}`;
  }

  const continueLearningUrl =
    lastSeriesId && lastVideoId
      ? `/series/${lastSeriesId}?lesson=${encodeURIComponent(lastVideoId)}`
      : "/library";

  return (
    <main dir="rtl" className="min-h-screen bg-[#f8f6ef]">

      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-10">

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-[#145c45]">
            الملف الشخصي
          </h1>

          <p className="mt-2 text-gray-500">
            تابع رحلتك العلمية وتقدمك في منصة سَنَد.
          </p>

        </div>

        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-[#145c45]">
              جارٍ تحميل بيانات حسابك...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl bg-white p-8 text-center text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>

            {/* بيانات الطالب */}
            <section className="mb-8 rounded-2xl bg-[#145c45] p-7 text-white shadow-sm">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e2c58e] text-3xl font-bold text-[#103f30]">
                  {fullName.charAt(0)}
                </div>

                <div>

                  <h2 className="text-2xl font-bold">
                    {fullName}
                  </h2>

                  <p className="mt-2 text-sm text-green-100">
                    {email}
                  </p>

                  <p className="mt-3 text-sm text-green-100">
                    نسأل الله أن يبارك في رحلتك في طلب العلم.
                  </p>

                </div>

              </div>
            </section>

            {/* الإحصائيات */}
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <StatCard
                title="السلاسل الملتحق بها"
                value={enrollments.length}
                icon="📚"
              />

              <StatCard
                title="الدروس المكتملة"
                value={completedLessons}
                icon="✓"
              />

              <StatCard
                title="إجمالي الدروس"
                value={totalLessons}
                icon="🎓"
              />

              <StatCard
                title="نسبة الإنجاز"
                value={`${overallPercentage}%`}
                icon="📈"
              />

            </section>

            {/* التقدم العام */}
            <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <div className="mb-4 flex items-center justify-between">

                <h2 className="text-xl font-bold text-gray-900">
                  تقدمك العلمي
                </h2>

                <span className="font-bold text-[#145c45]">
                  {overallPercentage}%
                </span>

              </div>

              <div className="h-4 overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-[#145c45] transition-all"
                  style={{
                    width: `${overallPercentage}%`,
                  }}
                />

              </div>

              <p className="mt-3 text-sm text-gray-500">
                أكملت {completedLessons} درساً من أصل {totalLessons} درساً.
              </p>

            </section>

            {/* آخر نشاط */}
            {lastProgress && lastSeriesId && lastVideoId && (
              <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

                <h2 className="mb-4 text-xl font-bold text-gray-900">
                  آخر نشاط تعليمي
                </h2>

                <p className="font-semibold text-[#145c45]">
                  {getLastLessonTitle(lastProgress.lesson_id)}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  آخر تحديث:{" "}
                  {new Date(lastProgress.updated_at).toLocaleDateString("ar")}
                </p>

                <Link
                  href={continueLearningUrl}
                  className="mt-5 inline-block rounded-lg bg-[#145c45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103f30]"
                >
                  متابعة التعلم
                </Link>

              </section>
            )}

            {/* السلاسل */}
            <section>

              <div className="mb-5">

                <h2 className="text-2xl font-bold text-gray-900">
                  سلاسلي التعليمية
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  جميع السلاسل التي التحقت بها.
                </p>

              </div>

              {series.length === 0 ? (
                <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">

                  <p className="text-gray-600">
                    لم تلتحق بأي سلسلة علمية حتى الآن.
                  </p>

                  <Link
                    href="/library"
                    className="mt-5 inline-block rounded-lg bg-[#145c45] px-6 py-3 text-white"
                  >
                    استكشف المكتبة
                  </Link>

                </div>
              ) : (

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {series.map((item) => {

                    const itemProgress = getSeriesProgress(item.id);

                    const percentage =
                      item.total_lessons > 0
                        ? Math.min(
                            100,
                            Math.round(
                              (itemProgress.completed /
                                item.total_lessons) *
                                100
                            )
                          )
                        : 0;

                    const continueUrl = getLastLessonUrl(item.id);

                    return (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >

                        <div className="mb-4 flex items-start justify-between gap-3">

                          <div>

                            <h3 className="text-lg font-bold text-[#145c45]">
                              {item.title}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                              {item.instructor}
                            </p>

                          </div>

                          <span className="rounded-full bg-[#edf4ef] px-3 py-1 text-xs font-semibold text-[#145c45]">
                            ملتحق
                          </span>

                        </div>

                        <div className="mb-3 flex justify-between text-sm">

                          <span className="text-gray-500">
                            {itemProgress.completed} من {item.total_lessons} درساً
                          </span>

                          <span className="font-bold text-[#145c45]">
                            {percentage}%
                          </span>

                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">

                          <div
                            className="h-full rounded-full bg-[#145c45] transition-all"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />

                        </div>

                        <Link
                          href={continueUrl}
                          className="mt-6 block rounded-lg bg-[#145c45] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#103f30]"
                        >
                          متابعة السلسلة
                        </Link>

                      </article>
                    );
                  })}

                </div>

              )}

            </section>

          </>
        )}

      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4ef] text-xl">
        {icon}
      </div>

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-[#145c45]">
        {value}
      </p>

    </div>
  );
}