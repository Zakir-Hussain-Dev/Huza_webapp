import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, memoryTimeline, story, type Memory } from "../data/memories";
import { asset, SectionTitle } from "./Ambient";

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false);
  return bad
    ? <div className={`grid place-items-center bg-wine text-sm text-blush ${className}`}>Photo not found</div>
    : <img src={asset(src)} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} className={`object-cover object-top ${className}`} />;
}

function Lightbox({ index, items, onClose, onChange }: { index: number; items: Memory[]; onClose: () => void; onChange: (i: number) => void }) {
  const step = useCallback((d: number) => onChange((index + d + items.length) % items.length), [index, items.length, onChange]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, step]);
  const m = items[index];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Photo viewer"
      className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-night/95 p-4" onClick={onClose}>
      <button aria-label="Close" onClick={onClose} className="absolute right-4 top-16 grid h-11 w-11 place-items-center rounded-full bg-ivory/10 text-ivory"><X /></button>
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-full w-full max-w-md flex-col items-center">
        <Photo src={m.src} alt={m.caption} className="max-h-[68svh] w-full rounded-md" />
        <p className="mt-4 font-hand text-2xl text-ivory">{m.caption}</p>
        <p className="text-sm text-gold">{m.date}</p>
        <div className="mt-4 flex gap-6">
          <button aria-label="Previous photo" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full bg-ivory/10 text-ivory"><ChevronLeft /></button>
          <button aria-label="Next photo" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full bg-ivory/10 text-ivory"><ChevronRight /></button>
        </div>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="memories" className="bg-ivory px-5 py-20">
      <SectionTitle>Our Memories</SectionTitle>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((m, i) => (
          <motion.button key={i} onClick={() => setOpen(i)} aria-label={`Open photo: ${m.caption}`}
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            whileHover={{ rotate: 0, scale: 1.03 }} style={{ rotate: i % 2 ? 2 : -2 }}
            className="mx-auto w-full max-w-xs bg-white p-3 pb-5 text-left shadow-xl">
            <Photo src={m.src} alt={m.caption} className="aspect-[4/5] w-full" />
            <p className="mt-3 font-hand text-2xl leading-tight text-wine">{m.caption}</p>
            <p className="text-xs text-wine/60">{m.date}</p>
          </motion.button>
        ))}
      </div>
      <h3 className="mb-8 mt-24 text-center font-display text-2xl text-wine sm:text-3xl">Moments along the way</h3>
      <ol className="relative mx-auto max-w-xl border-l border-gold/60 pl-8">
        {memoryTimeline.map((t, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative mb-10">
            <span className="absolute -left-[2.45rem] top-1 h-3 w-3 rounded-full bg-gold ring-4 ring-ivory" />
            <p className="text-xs text-gold">{t.date}</p>
            <h4 className="font-display text-xl text-wine">{t.title}</h4>
            <p className="text-sm leading-relaxed text-wine/80">{t.text}</p>
          </motion.li>
        ))}
      </ol>
      <AnimatePresence>{open !== null && <Lightbox index={open} items={gallery} onClose={() => setOpen(null)} onChange={setOpen} />}</AnimatePresence>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="px-5 py-20" style={{ background: "linear-gradient(#FBF5EC,#F4C9CF)" }}>
      <SectionTitle>Our Story</SectionTitle>
      <ol className="relative mx-auto max-w-3xl">
        <span aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-gold/60 sm:left-1/2" />
        {story.map((m, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7 }}
            className={`relative mb-14 pl-12 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10"}`}>
            <span className={`absolute top-6 h-3 w-3 rounded-full bg-gold ring-4 ring-blush left-[0.65rem] ${i % 2 ? "sm:-left-[0.4rem]" : "sm:left-auto sm:-right-[0.4rem]"}`} />
            <div className="overflow-hidden rounded-lg bg-white shadow-xl">
              <Photo src={m.src} alt={m.caption} className="aspect-[4/5] w-full" />
              <div className="p-4"><p className="text-xs text-gold">{m.date}</p><p className="font-hand text-2xl text-wine">{m.caption}</p></div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
