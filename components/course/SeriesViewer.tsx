"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import YouTube from "react-youtube";
import { createClient } from "@/lib/supabase/client";

export type Lesson = {
  title: string;
  videoId: string;
};

export type Section = {
  title: string;
  lessons: Lesson[];
};

type SeriesViewerProps = {
  seriesId: string;
  title: string;
  instructor: string;
  sections: Section[];
};

type ProgressRecord = {
  lesson_id: string;
  completed: boolean;
  last_position_seconds: number;
};

export default function SeriesViewer({
  seriesId,
  title,
  instructor,
  sections,
}: SeriesViewerProps) {
  const allLessons = useMemo(
    () => sections.flatMap((section) => section.lessons),
    [sections]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const [userId, setUserId] = useState<string | null>(null);
  const [enrolled, setEnrolled] = useState(false);

  const [authLoading, setAuthLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  const [progress, setProgress] = useState<
    Record<string, ProgressRecord>
  >({});

  const [resumePosition, setResumePosition] = useState(0);
  const [progressLoading, setProgressLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const playerRef = useRef<any>(null);

  const userIdRef = useRef<string | null>(null);
  const enrolledRef = useRef(false);

  const selectedLessonRef = useRef<Lesson | null>(null);
  const resumePositionRef = useRef(0);

  const saveInProgressRef = useRef(false);

  const selectedLesson = allLessons[selectedIndex];

  const lessonId = selectedLesson
    ? `${seriesId}:${selectedLesson.videoId}`
    : "";

  // تحديد الدرس من رابط الصفحة
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const requestedVideoId = params.get("lesson");

    if (!requestedVideoId) return;

    const index = allLessons.findIndex(
      (lesson) => lesson.videoId === requestedVideoId
    );

    if (index >= 0) {
      setSelectedIndex(index);
    }
  }, [allLessons]);

  // حساب نسبة الإنجاز
  const completedCount = Object.values(progress).filter(
    (item) => item.completed
  ).length;

  const progressPercentage =
    allLessons.length > 0
      ? Math.round(
          (completedCount / allLessons.length) * 100
        )
      : 0;

  // تحديث المراجع
  useEffect(() => {
    userIdRef.current = userId;
    enrolledRef.current = enrolled;
    selectedLessonRef.current = selectedLesson ?? null;
  }, [userId, enrolled, selectedLesson]);

  // التحقق من المستخدم والالتحاق
  useEffect(() => {
    let active = true;

    async function checkEnrollment() {
      setAuthLoading(true);

      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (!active) return;

      if (authError || !user) {
        setUserId(null);
        setEnrolled(false);
        setAuthLoading(false);
        return;
      }

      setUserId(user.id);

      const { data, error } = await supabase
        .from("series_enrollments")
        .select("id")
        .eq("user_id", user.id)
        .eq("series_id", seriesId)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setMessage("تعذر التحقق من الالتحاق بالسلسلة.");
      } else {
        setEnrolled(Boolean(data));
      }

      setAuthLoading(false);
    }

    checkEnrollment();

    return () => {
      active = false;
    };
  }, [seriesId]);

  // تحميل تقدم الدروس
  useEffect(() => {
    let active = true;

    async function loadProgress() {
      if (!userId || !enrolled) {
        setProgress({});
        return;
      }

      const supabase = createClient();

      const lessonIds = allLessons.map(
        (lesson) => `${seriesId}:${lesson.videoId}`
      );

      if (lessonIds.length === 0) return;

      const { data, error } = await supabase
        .from("lesson_progress")
        .select(
          "lesson_id, completed, last_position_seconds"
        )
        .eq("user_id", userId)
        .in("lesson_id", lessonIds);

      if (!active) return;

      if (error) {
        setMessage("تعذر تحميل تقدم الدروس.");
        return;
      }

      const records: Record<string, ProgressRecord> = {};

      for (const item of data ?? []) {
        records[item.lesson_id] = item;
      }

      setProgress(records);
    }

    loadProgress();

    return () => {
      active = false;
    };
  }, [userId, enrolled, seriesId, allLessons]);

  // استرجاع موضع الفيديو
  useEffect(() => {
    let active = true;

    async function loadLessonPosition() {
      setResumePosition(0);
      resumePositionRef.current = 0;

      playerRef.current = null;

      if (!userId || !enrolled || !lessonId) {
        setProgressLoading(false);
        return;
      }

      setProgressLoading(true);

      const supabase = createClient();

      const { data, error } = await supabase
        .from("lesson_progress")
        .select("last_position_seconds")
        .eq("user_id", userId)
        .eq("lesson_id", lessonId)
        .maybeSingle();

      if (!active) return;

      if (!error && data) {
        const position = Math.max(
          0,
          data.last_position_seconds ?? 0
        );

        setResumePosition(position);
        resumePositionRef.current = position;
      }

      setProgressLoading(false);
    }

    loadLessonPosition();

    return () => {
      active = false;
    };
  }, [userId, enrolled, lessonId]);

  // حفظ التقدم
  const saveProgress = useCallback(
    async (position: number, completed = false) => {
      const currentUserId = userIdRef.current;

      const currentLesson = selectedLessonRef.current;

      if (
        !currentUserId ||
        !enrolledRef.current ||
        !currentLesson
      ) {
        return;
      }

      if (saveInProgressRef.current) return;

      saveInProgressRef.current = true;
      setSaving(true);

      const currentLessonId =
        `${seriesId}:${currentLesson.videoId}`;

      try {
        const supabase = createClient();

        const { error } = await supabase
          .from("lesson_progress")
          .upsert(
            {
              user_id: currentUserId,
              lesson_id: currentLessonId,
              completed,
              last_position_seconds: Math.max(
                0,
                Math.floor(position)
              ),
              updated_at: new Date().toISOString(),
            },
            {
              onConflict: "user_id,lesson_id",
            }
          );

        if (error) {
          setMessage(
            "تعذر حفظ التقدم. تحقق من اتصال الإنترنت."
          );
          return;
        }

        setProgress((previous) => ({
          ...previous,

          [currentLessonId]: {
            lesson_id: currentLessonId,

            completed:
              completed ||
              Boolean(
                previous[currentLessonId]?.completed
              ),

            last_position_seconds: Math.max(
              0,
              Math.floor(position)
            ),
          },
        }));

        setMessage(
          completed
            ? "تم إكمال الدرس بنجاح. بارك الله فيك."
            : ""
        );
      } catch {
        setMessage("حدث خطأ أثناء حفظ التقدم.");
      } finally {
        saveInProgressRef.current = false;
        setSaving(false);
      }
    },
    [seriesId]
  );

  // الحفظ التلقائي كل 10 ثوانٍ
  useEffect(() => {
    if (!userId || !enrolled) return;

    const interval = setInterval(() => {
      const player = playerRef.current;

      if (!player || saveInProgressRef.current) return;

      try {
        const state = player.getPlayerState();

        if (state === 1 || state === 2) {
          const position = player.getCurrentTime();

          if (Number.isFinite(position)) {
            saveProgress(position);
          }
        }
      } catch {
        // تجاهل أخطاء المشغل أثناء الانتقال
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [userId, enrolled, saveProgress]);

  // الالتحاق بالسلسلة
  async function handleEnrollment() {
    if (!userId || enrolling) return;

    setEnrolling(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from("series_enrollments")
        .insert({
          user_id: userId,
          series_id: seriesId,
        });

      if (error) {
        setMessage(
          "تعذر تسجيل الالتحاق. حاول مرة أخرى."
        );
        return;
      }

      setEnrolled(true);

      setMessage(
        "تم تسجيلك في السلسلة بنجاح. وفقك الله في طلب العلم."
      );
    } catch {
      setMessage("حدث خطأ غير متوقع.");
    } finally {
      setEnrolling(false);
    }
  }

  // إكمال الدرس يدوياً
  async function handleCompleteLesson() {
    if (!selectedLesson || !enrolled) return;

    let position = 0;

    try {
      if (playerRef.current) {
        position = playerRef.current.getCurrentTime();
      }
    } catch {
      position = 0;
    }

    await saveProgress(position, true);
  }

  // جاهزية مشغل YouTube
  function handlePlayerReady(event: any) {
    playerRef.current = event.target;

    if (resumePositionRef.current > 0) {
      try {
        event.target.seekTo(
          resumePositionRef.current,
          true
        );
      } catch {
        // تجاهل خطأ الاستعادة
      }
    }
  }

  // محاولة استعادة الموضع بعد تحميل بيانات التقدم
  useEffect(() => {
    if (progressLoading || resumePosition <= 0) return;

    if (!playerRef.current) return;

    try {
      playerRef.current.seekTo(resumePosition, true);
    } catch {
      // المشغل قد لا يكون جاهزاً بعد
    }
  }, [
    resumePosition,
    progressLoading,
    selectedLesson?.videoId,
  ]);

  if (!selectedLesson) {
    return (
      <p className="p-8 text-center">
        لا توجد دروس في هذه السلسلة.
      </p>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#f8faf8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8">

        <Link
          href="/library"
          className="mb-6 inline-block text-sm font-medium text-[#145c45] hover:underline"
        >
          ← العودة إلى المكتبة
        </Link>

        {/* معلومات السلسلة */}
        <section className="mb-8 rounded-2xl bg-[#145c45] p-6 text-white">

          <h1 className="text-2xl font-bold md:text-3xl">
            {title}
          </h1>

          <p className="mt-3 text-sm text-green-100">
            {instructor}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-green-100">

            <span>
              {allLessons.length} درساً
            </span>

            <span>
              {sections.length} أقسام
            </span>

            {!authLoading && (
              <>
                {enrolled ? (
                  <span className="rounded-full bg-white/20 px-4 py-2 font-semibold text-white">
                    ✓ أنت ملتحق بهذه السلسلة
                  </span>
                ) : userId ? (
                  <button
                    onClick={handleEnrollment}
                    disabled={enrolling}
                    className="rounded-lg bg-[#e2c58e] px-5 py-2 font-bold text-[#103f30] disabled:opacity-60"
                  >
                    {enrolling
                      ? "جارٍ تسجيلك..."
                      : "التحق بالسلسلة"}
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="rounded-lg bg-[#e2c58e] px-5 py-2 font-bold text-[#103f30]"
                  >
                    سجّل الدخول للالتحاق
                  </Link>
                )}
              </>
            )}

          </div>

          {/* شريط التقدم */}
          {enrolled && (
            <div className="mt-6">

              <div className="mb-2 flex justify-between text-sm">
                <span>تقدمك في السلسلة</span>

                <span>
                  {progressPercentage}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/20">

                <div
                  className="h-full rounded-full bg-[#e2c58e] transition-all"
                  style={{
                    width: `${progressPercentage}%`,
                  }}
                />

              </div>

              <p className="mt-2 text-xs text-green-100">
                أكملت {completedCount} من {allLessons.length} درساً
              </p>

            </div>
          )}

          {message && (
            <p
              role="status"
              className="mt-4 text-sm text-white"
            >
              {message}
            </p>
          )}

        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* مشغل الفيديو */}
          <section className="lg:col-span-2">

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

              <div className="aspect-video bg-black">

                <YouTube
                  key={selectedLesson.videoId}
                  videoId={selectedLesson.videoId}
                  className="h-full w-full"
                  iframeClassName="h-full w-full"
                  onReady={handlePlayerReady}
                  onStateChange={(event) => {
                    if (!enrolled) return;

                    if (event.data === 0) {
                      saveProgress(
                        event.target.getCurrentTime(),
                        true
                      );
                    }

                    if (event.data === 2) {
                      saveProgress(
                        event.target.getCurrentTime()
                      );
                    }
                  }}
                  opts={{
                    width: "100%",
                    height: "100%",

                    playerVars: {
                      autoplay: 0,
                      rel: 0,
                      playsinline: 1,
                    },
                  }}
                />

              </div>

              <div className="p-5">

                <span className="text-xs font-semibold text-[#145c45]">
                  الدرس {selectedIndex + 1} من {allLessons.length}
                </span>

                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  {selectedLesson.title}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {instructor}
                </p>

                {enrolled && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">

                    <button
                      onClick={handleCompleteLesson}
                      disabled={Boolean(
                        progress[lessonId]?.completed
                      )}
                      className="rounded-lg bg-[#145c45] px-5 py-3 text-sm font-semibold text-white disabled:bg-gray-400"
                    >
                      {progress[lessonId]?.completed
                        ? "✓ الدرس مكتمل"
                        : "إكمال الدرس"}
                    </button>

                    <span className="text-xs text-gray-500">
                      {progressLoading
                        ? "جارٍ استرجاع تقدمك..."
                        : saving
                        ? "جارٍ حفظ تقدمك..."
                        : "يُحفظ تقدمك تلقائياً"}
                    </span>

                  </div>
                )}

                {/* التنقل بين الدروس */}
                <div className="mt-6 flex justify-between gap-3">

                  <button
                    onClick={() =>
                      setSelectedIndex((current) =>
                        Math.max(0, current - 1)
                      )
                    }
                    disabled={selectedIndex === 0}
                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm disabled:opacity-40"
                  >
                    الدرس السابق
                  </button>

                  <button
                    onClick={() =>
                      setSelectedIndex((current) =>
                        Math.min(
                          allLessons.length - 1,
                          current + 1
                        )
                      )
                    }
                    disabled={
                      selectedIndex === allLessons.length - 1
                    }
                    className="rounded-lg bg-[#145c45] px-4 py-2 text-sm text-white disabled:opacity-40"
                  >
                    الدرس التالي
                  </button>

                </div>

              </div>
            </div>

            {/* محتوى الدرس */}
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">

              <h3 className="text-lg font-bold text-gray-900">
                محتوى الدرس
              </h3>

              <p className="mt-3 text-sm leading-8 text-gray-500">
                سيتم إضافة الشرح المكتوب والتفصيل العلمي لهذا الدرس هنا.
              </p>

            </div>

          </section>

          {/* قائمة الدروس */}
          <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white lg:sticky lg:top-6">

            <div className="border-b border-gray-100 p-5">

              <h3 className="font-bold text-gray-900">
                محتويات السلسلة
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                اختر درساً لبدء المشاهدة
              </p>

            </div>

            <div className="max-h-[700px] overflow-y-auto">

              {sections.map((section, sectionIndex) => {
                const sectionStart = sections
                  .slice(0, sectionIndex)
                  .reduce(
                    (total, item) =>
                      total + item.lessons.length,
                    0
                  );

                return (
                  <div key={section.title}>

                    <div className="sticky top-0 border-y border-gray-100 bg-[#edf4ef] px-4 py-3">

                      <h4 className="text-sm font-bold text-[#145c45]">
                        {sectionIndex + 1}. {section.title}
                      </h4>

                      <p className="mt-1 text-xs text-gray-500">
                        {section.lessons.length} دروس
                      </p>

                    </div>

                    <div className="p-2">

                      {section.lessons.map(
                        (lesson, lessonIndex) => {
                          const globalIndex =
                            sectionStart + lessonIndex;

                          const isSelected =
                            globalIndex === selectedIndex;

                          const currentLessonId =
                            `${seriesId}:${lesson.videoId}`;

                          const isCompleted = Boolean(
                            progress[currentLessonId]?.completed
                          );

                          return (
                            <button
                              key={`${seriesId}-${lesson.videoId}`}
                              onClick={() =>
                                setSelectedIndex(globalIndex)
                              }
                              className={`mb-1 flex w-full items-center gap-3 rounded-lg p-3 text-right transition ${
                                isSelected
                                  ? "bg-[#edf4ef] text-[#145c45]"
                                  : "text-gray-700 hover:bg-gray-50"
                              }`}
                            >

                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                  isCompleted
                                    ? "bg-green-100 text-green-700"
                                    : isSelected
                                    ? "bg-[#145c45] text-white"
                                    : "bg-gray-100 text-gray-500"
                                }`}
                              >
                                {isCompleted
                                  ? "✓"
                                  : globalIndex + 1}
                              </span>

                              <span className="flex-1 text-sm font-medium">
                                {lesson.title}
                              </span>

                              {isSelected && (
                                <span className="text-xs font-semibold">
                                  الآن
                                </span>
                              )}

                            </button>
                          );
                        }
                      )}

                    </div>

                  </div>
                );
              })}

            </div>

          </aside>

        </div>
      </div>
    </main>
  );
}