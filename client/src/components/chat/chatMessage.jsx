import { motion } from "framer-motion";
import { HiUser, HiSparkles } from "react-icons/hi2";
import SQLCard from "./SQLCard";
import TypewriterText from "../common/TypewriterText";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      {isUser ? (
        <div className="flex justify-end mb-6">
          <div className="flex max-w-3xl items-start gap-3">
            <div className="rounded-2xl bg-primary px-4 py-3 text-[15px] leading-7 text-white shadow-md break-words">
              {message.content}
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
              <HiUser size={18} />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-4 mb-8">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15">
            <HiSparkles className="text-primary" size={18} />
          </div>

          <div className="flex-1 min-w-0">
            {message.explanation && (
              <div className="mb-4 rounded-2xl border border-white/10 bg-[#171717] p-4 text-[15px] leading-7 text-zinc-300 break-words">
                <TypewriterText text={message.explanation} />
              </div>
            )}

            {message.sql && <SQLCard sql={message.sql} />}
          </div>
        </div>
      )}
    </motion.div>
  );
}