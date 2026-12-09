import Link from "next/link";
import SeriesViewer from "@/components/course/SeriesViewer";

import { seerahSeries } from "@/data/seerah";
import { hadithSeries } from "@/data/hadith";
import { aqeedahSeries } from "@/data/aqeedah";
import { fiqhSeries } from "@/data/fiqh";

export function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" },
    { id: "4" },
  ];
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const seriesMap = {
    "1": seerahSeries,
    "2": hadithSeries,
    "3": aqeedahSeries,
    "4": fiqhSeries,
  };

  const series = seriesMap[id as keyof typeof seriesMap];

  if (!series) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#f8faf8]"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            السلسلة غير متاحة حالياً
          </h1>

          <Link
            href="/library"
            className="mt-5 inline-block rounded-lg bg-[#145c45] px-6 py-3 text-white"
          >
            العودة إلى المكتبة
          </Link>
        </div>
      </main>
    );
  }

  return (
    <SeriesViewer
      seriesId={series.id}
      title={series.title}
      instructor={series.instructor}
      sections={series.sections}
    />
  );
}