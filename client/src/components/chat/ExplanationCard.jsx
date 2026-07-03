import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

export default function ExplanationCard({ explanation }) {
  if (!explanation) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-border bg-card p-6 shadow-xl"
    >
      {/* Header */}

      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
          <HiSparkles className="text-xl text-primary" />
        </div>

        <div>
          <h3 className="font-semibold text-white">
            AI Explanation
          </h3>

          <p className="text-sm text-muted-foreground">
            Understanding your generated SQL
          </p>
        </div>
      </div>

      {/* Content */}

      <div className="space-y-4 text-[15px] leading-8 text-zinc-300">
        {explanation
          .split("\n")
          .filter((line) => line.trim() !== "")
          .map((line, index) => (
            <p key={index}>{line}</p>
          ))}
      </div>
    </motion.div>
  );
}