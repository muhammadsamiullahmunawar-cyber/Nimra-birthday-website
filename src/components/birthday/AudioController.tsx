import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { birthdayContent } from "@/lib/birthday/content";
export default function AudioController({ started }: { started: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (started && audio.current && birthdayContent.musicUrl)
      audio.current.play().catch(() => setMuted(true));
  }, [started]);
  return (
    <div className="audio-control">
      <button
        className="sound-button"
        onClick={() => {
          if (!birthdayContent.musicUrl) {
            setNotice((n) => !n);
            return;
          }
          setMuted((m) => !m);
        }}
        aria-label={
          birthdayContent.musicUrl ? (muted ? "Unmute music" : "Mute music") : "Music information"
        }
      >
        {muted || !birthdayContent.musicUrl ? <VolumeX size={16} /> : <Volume2 size={16} />}
        <span>{birthdayContent.musicUrl ? (muted ? "SOUND OFF" : "SOUND ON") : "MUSIC"}</span>
      </button>
      {notice && (
        <span className="audio-notice" role="status">
          Your birthday song is coming soon.
        </span>
      )}
      {birthdayContent.musicUrl && (
        <audio ref={audio} src={birthdayContent.musicUrl} loop muted={muted} preload="none" />
      )}
    </div>
  );
}
