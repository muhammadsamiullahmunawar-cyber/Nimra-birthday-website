import { lazy, Suspense, useCallback, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Pause, Play, RotateCcw, Send, Mail } from "lucide-react";
import { advance, canContinue, chapters, goBack, initialProgress } from "@/lib/birthday/content";
import roseAsset from "@/assets/nimra-roses.png.asset.json";
import { BirthdayRevealScene, FinalScene, SpecialDateScene } from "./RevealScenes";
import { LetterScene, MemoriesScene, WishesScene } from "./PaperScenes";
import AudioController from "./AudioController";
import RoseIntro from "./RoseIntro";
const CakeVideo = lazy(() => import("./CakeVideo"));

export default function Experience({
  characters,
  memories,
}: {
  characters: string;
  memories: string[];
}) {
  const [progress, setProgress] = useState(initialProgress);
  const [entering, setEntering] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const reduced = useReducedMotion();
  const paused = motionPaused || Boolean(reduced);
  const dark = progress.scene === 0;
  const entered = useCallback(() => {
    setProgress((p) => advance(p));
    setEntering(false);
  }, []);
  const cakeEnded = useCallback(
    () => setProgress((p) => (p.scene === 2 ? { ...p, cake: 3 } : p)),
    [],
  );
  const next = () => {
    if (progress.scene === 0) {
      setEntering(true);
      return;
    }
    setProgress((p) => advance(p));
  };
  const throwWish = () =>
    setProgress((p) => ({
      ...p,
      wishOpened: p.wishOpened.map((value, i) => (i === p.wish ? true : value)),
    }));
  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`experience ${dark ? "experience-dark" : ""} ${paused ? "motion-paused" : ""}`}
        data-testid="experience"
        data-scene={progress.scene}
      >
        {!dark && (
          <img
            className="floral-backdrop"
            src={roseAsset.url}
            alt=""
            width={1792}
            height={1008}
            fetchPriority="high"
          />
        )}
        {!dark && (
          <div
            className={`petal-field ${progress.scene === 7 ? "petal-finale" : ""}`}
            aria-hidden="true"
          >
            {Array.from({ length: progress.scene === 7 ? 32 : 16 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 17.7) % 100}%`,
                  animationDelay: `${-i * 1.3}s`,
                  animationDuration: `${12 + (i % 7)}s`,
                }}
              />
            ))}
          </div>
        )}
        <header className="experience-header">
          <div className="wordmark">
            <span>NIMRA</span>
            <small>A BIRTHDAY STORY</small>
          </div>
          <div className="header-right">
            <span className="edition">A LITTLE MAGIC, JUST FOR YOU</span>
            <AudioController started={progress.scene > 0 || entering} />
            <button
              className="motion-toggle"
              onClick={() => setMotionPaused((p) => !p)}
              aria-label={motionPaused ? "Play animations" : "Pause animations"}
            >
              {motionPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
        </header>
        <div className="scene-area">
          <AnimatePresence mode="wait">
            <motion.section
              className={`scene scene-${progress.scene}`}
              key={progress.scene}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: paused ? 0 : 0.5 }}
              aria-label={chapters[progress.scene]}
            >
              {progress.scene === 0 && (
                <div className="intro-scene">
                  <span className="intro-kicker">SOMETHING BEAUTIFUL IS ABOUT TO BEGIN</span>
                  <RoseIntro entering={entering} paused={paused} onEntered={entered} />
                  <div className="intro-copy">
                    <p className="eyebrow">FOR SOMEONE TRULY SPECIAL</p>
                    <h1>
                      A little magic.
                      <br />
                      <em>Just for you.</em>
                    </h1>
                    <p className="intro-description">
                      Eight little moments. One beautiful celebration.
                    </p>
                  </div>
                </div>
              )}
              {progress.scene === 1 && <BirthdayRevealScene />}
              {progress.scene === 2 && (
                <div className="cake-scene-content">
                  <p className="eyebrow">A SWEET LITTLE CELEBRATION</p>
                  <h1 className="scene-script">Make a wish, Nimra</h1>
                  <Suspense fallback={<div className="cake-video-wrap" />}>
                    <CakeVideo step={progress.cake} onEnded={cakeEnded} />
                  </Suspense>
                  <p className="scene-description">
                    {progress.cake === 0
                      ? "A chocolate vanilla cake, a candle, and a moment to remember."
                      : progress.cake === 1
                        ? "Make a wish… and celebrate!"
                        : "Hashir and Nimra, sharing the sweetest moment."}
                  </p>
                </div>
              )}
              {progress.scene === 3 && (
                <>
                  <WishesScene
                    wish={progress.wish}
                    opened={progress.wishOpened[progress.wish] === true}
                  />
                  <div className="character-cameo">
                    <img src={characters} alt="Nimra and Hashir" width={1792} height={1008} />
                    <span>NIMRA</span>
                    <span>HASHIR</span>
                  </div>
                </>
              )}
              {progress.scene === 4 && <MemoriesScene memory={progress.memory} images={memories} />}
              {progress.scene === 5 && (
                <>
                  <LetterScene opened={progress.letterOpened} />
                  <div className="character-cameo">
                    <img
                      src={characters}
                      alt="Nimra and Hashir with their letter"
                      width={1792}
                      height={1008}
                    />
                    <span>NIMRA</span>
                    <span>HASHIR</span>
                  </div>
                </>
              )}
              {progress.scene === 6 && <SpecialDateScene />}
              {progress.scene === 7 && <FinalScene />}
            </motion.section>
          </AnimatePresence>
        </div>
        <div className="scene-actions">
          {progress.scene === 2 && progress.cake < 3 ? (
            <button
              className="continue-button"
              disabled={progress.cake === 1}
              onClick={() => setProgress((p) => ({ ...p, cake: 1 }))}
            >
              <Heart size={16} />
              {progress.cake === 1 ? "Celebrating…" : "Celebrate Birthday"}
              <ArrowRight size={17} />
            </button>
          ) : progress.scene === 3 && !progress.wishOpened[progress.wish] ? (
            <button className="continue-button" onClick={throwWish}>
              <Send size={16} />
              Throw Wish
              <ArrowRight size={17} />
            </button>
          ) : progress.scene === 5 && !progress.letterOpened ? (
            <button
              className="continue-button"
              onClick={() => setProgress((p) => ({ ...p, letterOpened: true }))}
            >
              <Mail size={16} />
              Open Letter
              <ArrowRight size={17} />
            </button>
          ) : progress.scene === 7 ? (
            <button
              className="continue-button"
              onClick={() => setProgress((p) => ({ ...p, scene: 1 }))}
            >
              Celebrate again
              <RotateCcw size={16} />
            </button>
          ) : (
            <button
              className="continue-button"
              disabled={entering || !canContinue(progress)}
              onClick={next}
            >
              {entering ? "A little magic…" : dark ? "Begin the experience" : "Continue"}
              <ArrowRight size={17} />
            </button>
          )}
          <span className="action-caption">
            {dark
              ? "TAKE YOUR TIME. THIS MOMENT IS YOURS."
              : `${String(progress.scene + 1).padStart(2, "0")} / 08 · ${chapters[progress.scene]?.toUpperCase()}`}
          </span>
        </div>
        <footer className="experience-footer">
          <button
            className="back-button"
            disabled={dark}
            onClick={() => setProgress((p) => goBack(p))}
          >
            <ArrowLeft size={14} />
            Back
          </button>
          <nav className="chapter-dots" aria-label="Your birthday story">
            {chapters.map((chapter, i) => (
              <button
                key={chapter}
                aria-label={`Chapter ${i + 1}: ${chapter}`}
                aria-current={i === progress.scene ? "step" : undefined}
                disabled={i > progress.furthest}
                onClick={() => {
                  setEntering(false);
                  setProgress((p) => ({ ...p, scene: i }));
                }}
                className={i === progress.scene ? "current" : i < progress.scene ? "completed" : ""}
              >
                <span />
              </button>
            ))}
          </nav>
          <span className="footer-note">
            MADE WITH <Heart size={10} /> FOR NIMRA
          </span>
        </footer>
      </main>
    </MotionConfig>
  );
}
