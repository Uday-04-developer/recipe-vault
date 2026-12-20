import { lazy, Suspense, useEffect, useState } from "react";

const SplashCursor = lazy(() => import("./SplashCursor"));
const ImageTrail = lazy(() => import("./ImageTrail"));

function usePointerEffectsAllowed() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setAllowed(!reduced.matches && !touch.matches);
    update();
    reduced.addEventListener("change", update);
    touch.addEventListener("change", update);
    return () => {
      reduced.removeEventListener("change", update);
      touch.removeEventListener("change", update);
    };
  }, []);

  return allowed;
}

export function LazySplashCursor() {
  const allowed = usePointerEffectsAllowed();
  if (!allowed) return null;
  return (
    <Suspense fallback={null}>
      <SplashCursor />
    </Suspense>
  );
}

export function LazyImageTrail(props) {
  const allowed = usePointerEffectsAllowed();
  if (!allowed) return null;
  return (
    <Suspense fallback={null}>
      <ImageTrail {...props} />
    </Suspense>
  );
}
