import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { birthday, gift, letter } from "../data/memories";
import { asset, Petals, SectionTitle } from "./Ambient";

export function Hero() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
      <img src={asset(birthday.heroPhoto)} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_25%]" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(rgba(29,5,13,.55),rgba(74,14,31,.8))" }} />
      <Petals count={12} />
      <div className="relative z-10 max-w-2xl">
        <motion.h1 initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.4, delay: 0.3 }}
          className="font-display text-4xl font-medium leading-tight text-ivory sm:text-6xl">{birthday.title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }} className="mt-4 text-lg tracking-wide text-gold">{birthday.date}</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 1 }} className="mx-auto mt-6 max-w-md font-hand text-2xl text-blush sm:text-3xl">{birthday.subtitle}</motion.p>
      </div>
    </section>
  );
}

export function Letter() {
  const full = letter.paragraphs.join("\n\n");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setN(full.length); return; }
    const id = setInterval(() => setN((c) => { if (c >= full.length) { clearInterval(id); return c; } return c + 1; }), 26);
    return () => clearInterval(id);
  }, [seen, reduce, full]);
  const done = n >= full.length;
  return (
    <section id="letter" className="px-5 py-20" style={{ background: "linear-gradient(#F4C9CF,#e9aab5)" }}>
      <SectionTitle>Words From My Heart</SectionTitle>
      <div ref={ref} className="relative mx-auto max-w-xl rounded-sm bg-[#fffaf0] p-7 shadow-2xl sm:p-12"
        style={{ backgroundImage: "repeating-linear-gradient(transparent 0 33px,rgba(201,164,92,.18) 33px 34px)" }}>
        <p className="font-hand text-3xl text-wine">{letter.greeting}</p>
        <p className="mt-4 whitespace-pre-line font-hand text-[1.6rem] leading-[34px] text-wine/90">
          <span>{full.slice(0, n)}</span><span className="opacity-0">{full.slice(n)}</span>
        </p>
        <div className={`mt-6 text-right transition-opacity duration-1000 ${done ? "opacity-100" : "opacity-0"}`}>
          <p className="font-hand text-2xl text-wine/80">{letter.closing}</p>
          <p className="font-hand text-4xl text-wine">{letter.signature} ❤️</p>
        </div>
        {!done && <button onClick={() => setN(full.length)} className="absolute bottom-3 left-4 text-xs text-wine/50 underline">Show all</button>}
      </div>
    </section>
  );
}

export function Gift() {
  const [open, setOpen] = useState(false);
  const bits = useMemo(() => Array.from({ length: 56 }, (_, i) => ({
    x: ((i * 53) % 400) - 200, y: -(120 + ((i * 37) % 220)), r: (i * 47) % 720,
    c: ["#C9A45C", "#F4C9CF", "#a8324d", "#FBF5EC"][i % 4], w: 6 + (i % 5) * 2,
  })), []);
  return (
    <section id="gift" className="relative overflow-hidden px-5 py-24 text-center" style={{ background: "radial-gradient(circle at 50% 40%,#5a1428,#1d050d 75%)" }}>
      <SectionTitle light>A Little Gift</SectionTitle>
      <button onClick={() => setOpen(true)} disabled={open} aria-label="Open the gift" className="relative mx-auto block h-60 w-60">
        <motion.div aria-hidden animate={{ opacity: open ? 1 : 0, scale: open ? 1.6 : 0.6 }} transition={{ duration: 1.2 }}
          className="absolute -inset-16 rounded-full" style={{ background: "radial-gradient(circle,rgba(201,164,92,.7),transparent 65%)" }} />
        <motion.div animate={open ? { y: 0 } : { y: [0, -6, 0] }} transition={open ? {} : { repeat: Infinity, duration: 2.4 }} className="absolute inset-0">
          <div className="absolute bottom-0 left-4 right-4 h-36 rounded-md bg-gradient-to-br from-[#8c2a43] to-[#5a1428] shadow-2xl">
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gold" />
          </div>
          <motion.div animate={{ y: open ? -90 : 0, rotate: open ? -16 : 0, x: open ? 30 : 0 }} transition={{ duration: 0.9, type: "spring", bounce: 0.3 }}
            className="absolute left-1 right-1 top-[52px] h-[58px] rounded-md bg-gradient-to-br from-[#a8324d] to-[#6d1a31] shadow-lg">
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gold" />
            <Heart className="absolute -top-5 left-1/2 -translate-x-1/2 text-gold" size={30} fill="#C9A45C" />
          </motion.div>
        </motion.div>
        {open && bits.map((b, i) => (
          <motion.span key={i} aria-hidden className="absolute left-1/2 top-1/3 rounded-[1px]" style={{ width: b.w, height: b.w * 1.6, background: b.c }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: b.x, y: [0, b.y, b.y + 380], opacity: [1, 1, 0], rotate: b.r }} transition={{ duration: 2.6, ease: "easeOut" }} />
        ))}
        {open && <Petals count={8} />}
      </button>
      {!open && <p className="mt-8 font-hand text-3xl text-gold">{gift.hint}</p>}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1, duration: 1 }}
            className="relative z-10 mx-auto mt-10 max-w-md rounded-lg border border-gold/50 bg-ivory p-8 shadow-2xl">
            <h3 className="font-display text-2xl text-wine">{gift.title}</h3>
            <p className="mt-3 font-hand text-2xl leading-snug text-wine/90">{gift.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Forever({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
      <img src={asset(birthday.foreverPhoto)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(rgba(29,5,13,.6),rgba(29,5,13,.85))" }} />
      <div className="relative z-10 max-w-xl">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.4 }}
          className="font-display text-3xl italic leading-snug text-ivory sm:text-5xl">{birthday.foreverLine}</motion.p>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.6, duration: 1.2 }}
          className="mt-8 font-hand text-3xl text-gold">{birthday.signOff}</motion.p>
        <button onClick={onReplay} className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/60 px-6 py-2 text-sm text-ivory">
          <RotateCcw size={16} /> Replay the experience
        </button>
      </div>
    </section>
  );
}
