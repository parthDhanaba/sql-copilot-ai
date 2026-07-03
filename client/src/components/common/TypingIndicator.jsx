import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15">
        <HiSparkles className="text-primary" size={18} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#171717] px-4 py-3 shadow-md">
        <p className="mb-2 text-sm text-zinc-400">
          SQL Copilot is thinking
          <span className="ml-1 inline-flex">
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
              }}
            >
              .
            </motion.span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                delay: 0.2,
                repeat: Infinity,
              }}
            >
              .
            </motion.span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                delay: 0.4,
                repeat: Infinity,
              }}
            >
              .
            </motion.span>
          </span>
        </p>

        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -6, 0],
                opacity: [0.4, 1, 0.4],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.7,
                delay: i * 0.15,
              }}
              className="h-2 w-2 rounded-full bg-primary"
            />
          ))}
        </div>
      </div>
    </div>
  );
}