import { useCallback, useEffect, useRef } from "react";

const CAKE_VIDEO_SRC = "/assets/aistudio/Nimra_Cake_Scene_Smooth_1080p60__1__b1c2c051.mp4";

export default function CakeVideo({ step, onEnded }: { step: number; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  const handleEnded = useCallback(() => {
    onEnded();
  }, [onEnded]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    let cancelled = false;

    const holdFinalFrame = () => {
      if (cancelled || !Number.isFinite(v.duration) || v.duration <= 0) return;
      if (v.currentTime < v.duration - 0.1) {
        v.currentTime = Math.max(0, v.duration - 0.05);
      }
      v.pause();
    };

    const preventEarlyPlay = () => {
      if (step === 0) {
        v.pause();
        if (v.currentTime !== 0) v.currentTime = 0;
      }
    };

    v.autoplay = step === 1;

    if (step === 1) {
      v.currentTime = 0;
      v.muted = false;
      v.play().catch(() => {
        if (cancelled) return;
        v.muted = true;
        void v.play().catch(() => {
          if (!cancelled) onEnded();
        });
      });
    } else if (step === 0) {
      v.pause();
      if (v.currentTime !== 0) v.currentTime = 0;
      v.addEventListener("play", preventEarlyPlay);
    } else if (step >= 3) {
      if (v.readyState >= 1 && Number.isFinite(v.duration) && v.duration > 0) {
        if (v.currentTime < 0.1) holdFinalFrame();
      } else {
        v.addEventListener("loadedmetadata", holdFinalFrame, { once: true });
      }
    }

    return () => {
      cancelled = true;
      v.removeEventListener("play", preventEarlyPlay);
      v.removeEventListener("loadedmetadata", holdFinalFrame);
    };
  }, [step, onEnded]);

  useEffect(() => {
    const v = ref.current;
    return () => {
      if (v) {
        v.pause();
      }
    };
  }, []);

  return (
    <div className={`cake-video-wrap ${step >= 3 ? "is-done" : ""}`}>
      <div className="cake-video-frame">
        <video
          ref={ref}
          src={CAKE_VIDEO_SRC}
          preload="auto"
          autoPlay
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          onContextMenu={(e) => e.preventDefault()}
          onEnded={handleEnded}
          aria-label="Nimra and Hashir celebrating with a chocolate vanilla cake"
        />
      </div>
      <div className="cake-sparkles" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 23) % 100}%`, animationDelay: `${-i * 0.7}s` }} />
        ))}
      </div>
      {step >= 3 && <span className="cake-finish">Happy Birthday, Nimra ❤️</span>}
    </div>
  );
}
