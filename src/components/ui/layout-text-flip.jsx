"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import GradientText from "../GradientText";

export const LayoutTextFlip = ({
  text = "Build Amazing",
  words = ["Landing Pages", "Component Blocks", "Page Sections", "3D Shaders"],
  duration = 3000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!words.length) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, [words.length, duration]);

  return (
    <>
      <motion.span
        layoutId="subtext"
        className="text-xl sm:text-2xl font-bold tracking-tight drop-shadow-lg md:text-4xl"
      >
        {text}
      </motion.span>
    
      <motion.span
        layout
        className="relative w-full max-w-[min(100%,20rem)] sm:max-w-none sm:w-fit mx-auto sm:mx-0 overflow-hidden rounded-md border border-transparent animate-bounce bg-white/0 text-yellow-200/80 transition-colors duration-300 px-2 sm:px-4 py-2 text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-normal tracking-normal italic shadow-xl ring shadow-black/10 ring-black/10 drop-shadow-lg text-center sm:text-left dark:bg-neutral-900 dark:text-white dark:shadow-sm dark:ring-1 dark:shadow-white/10 dark:ring-white/10"
       style={{ fontFamily: `'Pacifico', cursive` }}>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={currentIndex}
            initial={{ y: -40, filter: "blur(10px)" }}
            animate={{
              y: 0,
              filter: "blur(0px)",
            }}
            exit={{ y: 50, filter: "blur(10px)", opacity: 0 }}
            transition={{
              duration: 0.5,
            }}
            className={cn("inline-block max-w-full break-words sm:whitespace-nowrap text-balance sm:text-pretty")}
          >
            {words[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </motion.span>

    </>
  );
};
