/** Lightweight Suspense fallback — avoids pulling in react-spinners */
export function RouteLoadingBar() {
  return (
    <div
      className="mt-4 h-1 w-full rounded-full bg-muted animate-pulse"
      role="status"
      aria-label="Loading"
    />
  );
}
