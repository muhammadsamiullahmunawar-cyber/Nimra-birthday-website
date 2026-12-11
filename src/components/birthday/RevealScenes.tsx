import { motion } from "framer-motion";
import { birthdayContent } from "@/lib/birthday/content";
export function BirthdayRevealScene() {
  return (
    <div className="reveal-scene">
      <p className="eyebrow">TODAY, THE WORLD IS A LITTLE MORE BEAUTIFUL</p>
      <motion.h1
        className="birthday-heading"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        <span>Happy Birthday</span>
        <strong>Nimra</strong>
      </motion.h1>
      <div className="flourish">──── ❦ ────</div>
      <p className="scene-description">A celebration made just for you.</p>
      <span className="tiny-date">12 · DECEMBER · 2005</span>
    </div>
  );
}
export function SpecialDateScene() {
  return (
    <div className="date-scene">
      <p className="eyebrow">THE DAY YOUR STORY BEGAN</p>
      <div className="flourish">❦</div>
      <h1>
        <span className="date-day">12</span>
        <span className="date-month">DECEMBER</span>
        <span className="date-year">2005</span>
      </h1>
      <div className="date-rule" />
      <p className="date-weekday">{birthdayContent.day}</p>
      <div className="flourish">❦</div>
    </div>
  );
}
export function FinalScene() {
  return (
    <div className="reveal-scene finale">
      <p className="eyebrow">THE LAST PAGE. THE SAME WISH.</p>
      <h1 className="birthday-heading">
        <span>Happy Birthday</span>
        <strong>Nimra!</strong>
      </h1>
      <div className="flourish">──── ❦ ────</div>
      <p className="scene-description">With best wishes,</p>
      <p className="sender-script">Hashir</p>
      <span className="tiny-date">A LITTLE CELEBRATION. ALL FOR YOU.</span>
    </div>
  );
}
