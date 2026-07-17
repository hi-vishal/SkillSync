import { Suspense } from "react";
import { RouteLoadingBar } from "@/components/ui/route-loading-bar";

export default function Layout({ children }) {
  return (
    <div className="px-5">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">Industry Insights</h1>
      </div>
      <Suspense fallback={<RouteLoadingBar />}>
        {children}
      </Suspense>
    </div>
  );
}
