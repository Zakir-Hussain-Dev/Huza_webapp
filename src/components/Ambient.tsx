import { useEffect, useMemo, useState } from "react";
import { Heart, Pause, Play } from "lucide-react";
import { music } from "../data/memories";

export const asset = (p: string) => import.meta.env.BASE_URL + p;

export function Petals({ count = 16, dark = true }: { count?: number; dark?: boolean }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: `${(i * 97) % 100}%`, size: 10 + ((i * 7) % 12), dur: 9 + ((i * 5) % 9), delay: -((i * 3) % 12),
    dx: `${((i % 5) - 2) * 30}px`, color: i % 3 === 0 ? "#F4C9CF" : i % 3 === 1 ? "#a8324d" : "#C9A45C",
  })), [count]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: dark ? 0.7 : 0.5 }}>
      {items.map((p, i) => (
        <span key={i} className="petal" style={{ left: p.left, width: p.size, height: p.size, background: p.color,
          animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, ["--dx" as string]: p.dx }} />
      ))}
    </div>
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const h = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", h);
    return () => window.removeEventListener("pointermove", h);
  }, []);
  if (!pos) return null;
  return <div aria-hidden className="pointer-events-none fixed z-[65] h-40 w-40 rounded-full"
    style={{ left: pos.x - 80, top: pos.y - 80, background: "radial-gradient(circle,rgba(201,164,92,.28),transparent 65%)" }} />;
}

export function MusicButton() {
  const [audio] = useState(() => (music.src ? new Audio(asset(music.src)) : null));
  const [on, setOn] = useState(false);
  const [note, setNote] = useState(false);
  useEffect(() => { if (audio) audio.loop = true; return () => audio?.pause(); }, [audio]);
  const toggle = () => {
    if (!audio) { setNote(true); setTimeout(() => setNote(false), 3500); return; }
    if (on) { audio.pause(); setOn(false); } else { audio.play().then(() => setOn(true)).catch(() => setOn(false)); }
  };
  return (
    <div className="fixed right-4 top-4 z-[80] flex flex-col items-end gap-2" style={{ top: "max(1rem, env(safe-area-inset-top))" }}>
      <button onClick={toggle} aria-pressed={on} aria-label={on ? "Pause music" : "Play music"}
        className="flex h-11 items-center gap-2 rounded-full border border-gold/60 bg-night/70 px-4 text-sm text-ivory backdrop-blur">
        {on ? <Pause size={16} /> : <Play size={16} />} {on ? "Pause" : "Music"}
      </button>
      {note && <p className="max-w-[16rem] rounded-xl bg-ivory p-3 text-xs text-wine shadow-lg">No song added yet. Put an mp3 in public/audio and set it in src/data/memories.ts.</p>}
    </div>
  );
}

export function SectionTitle({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className="mb-10 text-center">
      <h2 className={`font-display text-3xl font-medium sm:text-5xl ${light ? "text-ivory" : "text-wine"}`}>{children}</h2>
      <Heart className="mx-auto mt-4 text-gold" size={18} fill="#C9A45C" />
    </div>
  );
}
