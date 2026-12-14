import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { CursorGlow, MusicButton } from "./components/Ambient";
import { Envelope, Loader } from "./components/Intro";
import { Gallery, Story } from "./components/Memories";
import { Forever, Gift, Hero, Letter } from "./components/Finale";

type Stage = "loading" | "envelope" | "main";

export default function App() {
  const [stage, setStage] = useState<Stage>("loading");
  useEffect(() => { const t = setTimeout(() => setStage("envelope"), 1800); return () => clearTimeout(t); }, []);
  useEffect(() => { document.body.style.overflow = stage === "main" ? "" : "hidden"; }, [stage]);
  const replay = () => { window.scrollTo({ top: 0 }); setStage("envelope"); };
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <CursorGlow />
        {stage !== "loading" && <MusicButton />}
        <AnimatePresence mode="wait">
          {stage === "loading" && <Loader key="l" />}
          {stage === "envelope" && <Envelope key="e" onOpen={() => setStage("main")} />}
          {stage === "main" && (
            <motion.main key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
              <Hero /><Gallery /><Letter /><Story /><Gift /><Forever onReplay={replay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
