import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

interface AmaterasuTransitionContextValue {
  navigateWithBloom: (to: string) => void;
  isTransitioning: boolean;
}

const AmaterasuTransitionContext = createContext<AmaterasuTransitionContextValue>({
  navigateWithBloom: () => {},
  isTransitioning: false,
});

export function useAmaterasuTransition() {
  return useContext(AmaterasuTransitionContext);
}

/**
 * Replicates Amaterasu.ai's signature "Start Your Journey" luminous white-cyan-periwinkle
 * overexposure bloom transition between Vision (/) and Journey (/journey).
 */
export function AmaterasuTransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<"idle" | "bloom-in" | "peak" | "bloom-out">("idle");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const navigateWithBloom = useCallback(
    (to: string) => {
      const normalizedCurrent = location.pathname.replace(/\/+$/, "") || "/";
      const normalizedTarget = to.replace(/\/+$/, "") || "/";

      if (normalizedCurrent === normalizedTarget) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      clearTimers();
      setPhase("bloom-in");

      // Reach luminous peak & switch SPA route cleanly behind the radiance
      const t1 = window.setTimeout(() => {
        setPhase("peak");
        navigate(to);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        document.documentElement.style.setProperty("--app-scroll", "0");
      }, 390);

      // Dissolve light veil so the destination hero emerges softly out of pure luminescence
      const t2 = window.setTimeout(() => {
        setPhase("bloom-out");
      }, 560);

      // Finish & clean up overlay
      const t3 = window.setTimeout(() => {
        setPhase("idle");
      }, 1260);

      timersRef.current = [t1, t2, t3];
    },
    [location.pathname, navigate]
  );

  const isVisible = phase !== "idle";

  return (
    <AmaterasuTransitionContext.Provider
      value={{ navigateWithBloom, isTransitioning: isVisible }}
    >
      {children}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="amaterasu-bloom-veil"
            aria-hidden="true"
            className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === "bloom-out" ? 0 : 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: phase === "bloom-out" ? 0.68 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Outer soft sky-cyan & periwinkle atmospheric ring */}
            <motion.div
              className="absolute inset-[-15%]"
              initial={{ scale: 0.72, opacity: 0.45 }}
              animate={{
                scale: phase === "bloom-out" ? 1.24 : 1.06,
                opacity: phase === "bloom-out" ? 0 : 1,
              }}
              transition={{
                duration: phase === "bloom-out" ? 0.7 : 0.44,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                background:
                  "radial-gradient(ellipse 68% 68% at 50% 48%, #ffffff 0%, #ffffff 34%, rgba(212, 244, 252, 0.96) 56%, rgba(132, 205, 238, 0.94) 76%, rgba(173, 184, 240, 0.92) 100%)",
              }}
            />

            {/* Pure central luminance flash peak */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{
                opacity: phase === "peak" ? 0.98 : phase === "bloom-in" ? 0.85 : 0,
              }}
              transition={{ duration: phase === "bloom-out" ? 0.55 : 0.32 }}
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, #ffffff 0%, rgba(255, 255, 255, 0.96) 52%, rgba(236, 249, 255, 0.88) 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </AmaterasuTransitionContext.Provider>
  );
}
