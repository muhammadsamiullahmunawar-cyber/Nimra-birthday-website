import { motion } from "framer-motion";
import { birthdayContent } from "@/lib/birthday/content";

export function Envelope({
  opened,
  children,
  letter = false,
}: {
  opened: boolean;
  children: React.ReactNode;
  letter?: boolean;
}) {
  return (
    <div className={`envelope-stage ${opened ? "is-open" : ""} ${letter ? "letter-envelope" : ""}`}>
      <motion.div
        className="envelope"
        initial={{ y: 90, rotate: -16, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="envelope-back" />
        <div className="envelope-flap" />
        <div className="paper-card">{children}</div>
        <div className="envelope-front" />
        <div className="wax-seal">
          <span>N</span>
        </div>
        <span className="envelope-caption">for Nimra, with love</span>
      </motion.div>
    </div>
  );
}
export function WishesScene({ wish, opened }: { wish: number; opened: boolean }) {
  return (
    <div className="paper-scene" key={wish}>
      <p className="eyebrow">A LITTLE SOMETHING FROM HASHIR</p>
      <h1 className="scene-script">Three little wishes</h1>
      <p className="scene-description">One envelope. One wish. One little moment for you.</p>
      <Envelope opened={opened}>
        <span className="paper-number">WISH {["ONE", "TWO", "THREE"][wish]}</span>
        <h2 className="wish-title">For you, Nimra</h2>
        <p>{birthdayContent.wishes[wish]}</p>
      </Envelope>
      <div className="wish-indicators" aria-label={`Wish ${wish + 1} of 3`}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={i === wish ? "active" : ""} />
        ))}
      </div>
    </div>
  );
}
export function LetterScene({ opened }: { opened: boolean }) {
  return (
    <div className="paper-scene">
      <p className="eyebrow">SOME WORDS ARE WORTH KEEPING</p>
      <h1 className="scene-script">A letter for you</h1>
      <Envelope opened={opened} letter>
        <p className="letter-greeting">Dear Nimra,</p>
        <p className="letter-body">{birthdayContent.letter}</p>
        <p className="letter-signoff">
          With Best Wishes,
          <br />
          <span>Hashir</span>
        </p>
      </Envelope>
    </div>
  );
}
export function MemoriesScene({ memory, images }: { memory: number; images: string[] }) {
  return (
    <div className="memories-scene">
      <p className="eyebrow">TWO MOMENTS TO KEEP CLOSE</p>
      <h1 className="scene-script">Our memories</h1>
      <motion.figure
        key={memory}
        className="memory-frame"
        initial={{ y: 140, rotateY: -25, rotate: -12, opacity: 0 }}
        animate={{ y: 0, rotateY: 0, rotate: memory === 0 ? -3 : 3, opacity: 1 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={images[memory]}
          alt={
            memory === 0
              ? "Nimra and Hashir sitting together in a peaceful park"
              : "Nimra and Hashir enjoying ice cream together"
          }
          width={1200}
          height={900}
        />
        <figcaption>
          <span>0{memory + 1}</span>
          {memory === 0 ? "A little peace, together." : "A little sweetness, together."}
          <span>♡</span>
        </figcaption>
      </motion.figure>
      <p className="memory-note">
        {memory === 0 ? "A peaceful afternoon in the park" : "Ice cream & the sweetest company"}
      </p>
    </div>
  );
}
