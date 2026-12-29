import { useState, useEffect } from "react";
import { isCapacitorNative } from "@/lib/platform";
import { brand } from "@/lib/brand";

const SPLASH_DURATION = 2400; // ms before starting fade-out
const FADE_DURATION = 500;    // ms for fade animation

interface SplashScreenProps {
  onDone: () => void;
}

export function SplashScreen({ onDone }: SplashScreenProps) {
  const [phase, setPhase] = useState<"in" | "visible" | "out">("in");
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // Fade in → visible → fade out
    const t1 = setTimeout(() => setPhase("visible"), 50);
    const t2 = setTimeout(() => setPhase("out"), SPLASH_DURATION);
    const t3 = setTimeout(onDone, SPLASH_DURATION + FADE_DURATION);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div
      dir="rtl"
      role="status"
      aria-label={brand.nameAr}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#f8e9da",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: phase === "out" ? 0 : phase === "visible" ? 1 : 0,
        transition: reduceMotion
          ? "none"
          : phase === "out"
            ? `opacity ${FADE_DURATION}ms ease-in`
            : "opacity 400ms ease-out",
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
    >
      <img
        src={brand.splashImageUrl}
        alt=""
        aria-hidden="true"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "contain",
          opacity: phase === "in" ? 0.92 : 1,
          transition: reduceMotion ? "none" : "opacity 400ms ease-out",
        }}
      />
    </div>
  );
}

/**
 * Hook: returns true while the splash is visible.
 * Only activates inside a Capacitor native app.
 */
export function useSplash() {
  const native = isCapacitorNative();
  const [showing, setShowing] = useState(native);
  return { showing, done: () => setShowing(false) };
}
