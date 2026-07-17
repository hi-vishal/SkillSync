"use client";

import dynamic from "next/dynamic";

const PerformanceChart = dynamic(
  () => import("./performace-chart"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] animate-pulse rounded-lg border bg-muted" />
    ),
  }
);

export default function PerformanceChartLazy(props) {
  return <PerformanceChart {...props} />;
}
