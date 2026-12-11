import { useEffect } from "react";
import { motion } from "framer-motion";
import rose from "@/assets/nimra-rose-opening.png.asset.json";

export default function RoseIntro({
  entering,
  paused,
  onEntered,
}: {
  entering: boolean;
  paused: boolean;
  onEntered: () => void;
}) {
  useEffect(() => {
    if (!entering) return;
    const t = window.setTimeout(onEntered, paused ? 0 : 1900);
    return () => window.clearTimeout(t);
  }, [entering, paused, onEntered]);
  return (
    <div className="rose-stage" data-testid="rose-intro">
      <motion.div
        className="rose-zoom"
        initial={{ scale: 1 }}
        animate={entering ? { scale: 7, y: "18%" } : { scale: [1, 1.04, 1] }}
        transition={
          entering
            ? { duration: paused ? 0 : 1.9, ease: [0.7, 0, 0.3, 1] }
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <img src={rose.url} alt="A single red rose" width={132} height={271} />
      </motion.div>
      <div className="rose-glow" aria-hidden="true" />
      {entering && (
        <motion.div
          className="rose-flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: paused ? 0 : 1.2, duration: 0.7 }}
        />
      )}
    </div>
  );
}
