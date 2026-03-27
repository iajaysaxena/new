import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?/";
const targetText = "AJAY SAXENA";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [displayText, setDisplayText] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [counter, setCounter] = useState(0);

  const scramble = useCallback(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < iteration) return targetText[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      iteration += 1 / 3;
      if (iteration >= targetText.length) {
        clearInterval(interval);
        setDisplayText(targetText);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = scramble();
    const counterInterval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(counterInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 2200);

    return () => {
      cleanup();
      clearTimeout(timer);
      clearInterval(counterInterval);
    };
  }, [scramble, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1
            className="font-mono text-3xl md:text-5xl font-bold tracking-[0.1em] text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {displayText}
          </motion.h1>
          <motion.p
            className="font-mono text-xs tracking-[0.2em] text-muted-foreground mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            SYSTEM INITIALIZATION
          </motion.p>
          <motion.div
            className="absolute bottom-12 right-12 font-mono text-8xl md:text-9xl font-bold text-muted/50 select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {String(counter).padStart(3, "0")}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
