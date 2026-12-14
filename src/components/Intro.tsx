import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { birthday } from "../data/memories";
import { Petals } from "./Ambient";

export function Loader() {
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="fixed inset-0 z-[90] grid place-items-center bg-night">
      <motion.div animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
        <Heart size={44} className="text-gold" fill="#C9A45C" />
      </motion.div>
    </motion.div>
  );
}

export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const go = () => { if (open) return; setOpen(true); setTimeout(onOpen, 1900); };
  return (
    <motion.section exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.9 }}
      className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center"
      style={{ background: "radial-gradient(circle at 50% 45%, #5a1428 0%, #1d050d 70%)" }}>
      <Petals />
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative h-44 w-72 max-w-[80vw] sm:h-52 sm:w-80" style={{ perspective: 900 }}>
          <motion.div aria-hidden animate={{ opacity: open ? 1 : [0.5, 0.9, 0.5] }} transition={{ repeat: open ? 0 : Infinity, duration: 3 }}
            className="absolute -inset-10 rounded-full" style={{ background: "radial-gradient(circle,rgba(201,164,92,.55),transparent 65%)" }} />
          <div className="absolute inset-0 rounded-md bg-[#7a1f38] shadow-2xl" />
          <motion.div animate={{ y: open ? -90 : 0 }} transition={{ delay: 0.7, duration: 0.9 }}
            className="absolute inset-x-4 top-3 bottom-3 grid place-items-center rounded-sm bg-ivory">
            <Heart className="text-wine" fill="#4A0E1F" />
          </motion.div>
          <div className="absolute inset-0 rounded-md" style={{ background: "linear-gradient(135deg,#8c2a43 50%,transparent 50%),linear-gradient(225deg,#8c2a43 50%,transparent 50%)" }} />
          <motion.div animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: 0.8 }}
            className="absolute inset-x-0 top-0 h-1/2 origin-top bg-[#9a3149]" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", zIndex: open ? 0 : 5 }} />
          {!open && <div className="absolute left-1/2 top-1/2 z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold"><Heart size={16} className="text-wine" fill="#4A0E1F" /></div>}
        </div>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }}
          className="mt-16 max-w-md font-display text-2xl italic text-ivory sm:text-3xl">{birthday.envelopeLine}</motion.p>
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} onClick={go} disabled={open}
          className="mt-8 min-h-12 rounded-full bg-gold px-8 py-3 text-sm font-medium text-wine shadow-lg transition active:scale-95 disabled:opacity-60">
          {birthday.openButton}
        </motion.button>
      </div>
    </motion.section>
  );
}
