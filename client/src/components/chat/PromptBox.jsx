import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiArrowUp, HiPaperClip, HiMicrophone } from "react-icons/hi2";

import { useChat } from "../../context/ChatContext";
import VoiceModal from "../voice/VoiceModal";

export default function PromptBox() {
  const { prompt, setPrompt, sendMessage, loading } = useChat();

  const textareaRef = useRef(null);
  const [voiceOpen, setVoiceOpen] = useState(false);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "0px";
    textarea.style.height = Math.min(textarea.scrollHeight, 160) + "px";
  }, [prompt]);

  function handleSend() {
    if (!prompt.trim() || loading) return;
    sendMessage(prompt);
  }

  function handleVoiceResult(text) {
    setPrompt(text);

    setTimeout(() => {
      sendMessage(text);
    }, 200);
  }

  return (
    <>
      <div className="shrink-0 border-t border-[#2A2A2A] bg-[#0D0D0D]/95 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-5xl px-6 py-4">
          <motion.div
            layout
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#171717] shadow-xl"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={prompt}
              placeholder="Ask SQL Copilot anything..."
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full resize-none bg-transparent px-5 py-4 text-[15px] leading-6 text-white outline-none placeholder:text-zinc-500"
              style={{
                maxHeight: "160px",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />

            <div className="flex items-center justify-between px-3 pb-3">
              <div className="flex items-center gap-1.5">
                <button className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white">
                  <HiPaperClip size={18} />
                </button>

                <button
                  onClick={() => setVoiceOpen(true)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-primary"
                >
                  <HiMicrophone size={18} />
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSend}
                disabled={!prompt.trim() || loading}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <HiArrowUp size={18} />
              </motion.button>
            </div>
          </motion.div>

          <p className="mt-2 px-1 text-center text-[11px] text-zinc-500">
            SQL Copilot AI can make mistakes. Verify important queries before running them.
          </p>
        </div>
      </div>

      <VoiceModal
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        onResult={handleVoiceResult}
      />
    </>
  );
}