
import { motion } from "motion/react";

type LoadingScreenProps = {
  appname?: string;
};

export default function LoadingScreen({
  appname = "Portfolio",
}: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background text-foreground"
    >
      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold tracking-tight"
      >
        {appname}<span className="text-primary">.</span>
      </motion.h1>

      {/* Loading Bar */}
      <div className="mt-8 h-1 w-40 overflow-hidden rounded-full bg-surface-hover">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-full rounded-full bg-primary"
        />
      </div>

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm tracking-widest text-text-secondary"
      >
        LOADING...
      </motion.p>
    </motion.div>
  );
}
