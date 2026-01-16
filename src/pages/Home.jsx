import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import DarkVeil from "../components/DarkVeil";
import DecryptedText from "../components/DecryptedText";
import { scrollToSection } from "../utils/scrollToSection";
import useInView from "../utils/useInView";

export default function Home() {
  const [veilReady, setVeilReady] = useState(false);
  const [ref, inView] = useInView(0.25);

  return (
    <section
      ref={ref}
      id="home"
      className="scroll-mt-[110px] relative min-h-screen overflow-hidden bg-black"
    >
      {/* ✅ DarkVeil Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          {inView && (
            <motion.div
              key="veil"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <DarkVeil
                active={inView}
                onReady={() => setVeilReady(true)}
                height="100%"
                hueShift={0}
                noiseIntensity={0.03}
                scanlineIntensity={0.08}
                scanlineFrequency={2.5}
                warpAmount={0.12}
                speed={0.35}
                // ✅ performance settings
                maxDpr={1.35}
                maxFps={30}
                resolutionScale={1}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* overlay */}
      <div className="absolute inset-0 z-[1] bg-black/45" />

      {/* UI content */}
      <AnimatePresence>
        {veilReady && (
          <motion.div
            className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="max-w-5xl"
              initial={{ opacity: 0, y: 40, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white">
                <DecryptedText
                  text="Welcome to Chrysalis 2026"
                  animateOn="view"
                  speed={22}
                  maxIterations={22}
                  sequential={true}
                  revealDirection="center"
                  className="text-slate-200 drop-shadow-[0_0_25px_rgba(255,255,255,0.12)]"
                  encryptedClassName="text-white/20"
                />
              </h1>

              <motion.p
                className="mt-6 text-white/70 text-base sm:text-lg md:text-xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1.0, ease: "easeOut" }}
              >
                Chrysalis 2026 is not just a tech fest — it’s an experience.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 1.0, ease: "easeOut" }}
              >
                <button
                  onClick={() => scrollToSection("about", 110)}
                  className="
                    w-full sm:w-auto
                    px-7 py-3 rounded-full
                    bg-white text-black font-semibold
                    hover:opacity-90 transition
                  "
                >
                  Explore Events
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
