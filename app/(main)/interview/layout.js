import { Suspense } from "react";
import { RouteLoadingBar } from "@/components/ui/route-loading-bar";

export default function Layout({ children }) {
  return (
    <div className="px-5">
      <Suspense fallback={<RouteLoadingBar />}>
        {children}
      </Suspense>
    </div>
  );
}
