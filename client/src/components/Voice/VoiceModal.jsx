import { AnimatePresence, motion } from "framer-motion";
import {
  HiMicrophone,
  HiXMark,
} from "react-icons/hi2";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import VoiceAnimation from "./VoiceAnimation";

export default function VoiceModal({
  open,
  onClose,
  onResult,
}) {
  const [status, setStatus] = useState("Listening...");
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    if (!open) return;

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error(
        "Speech Recognition is not supported in this browser."
      );
      onClose();
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    setStatus("Listening...");
    setTranscript("");

    recognition.start();

    recognition.onresult = (event) => {
      let text = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        text += event.results[i][0].transcript;
      }

      setTranscript(text);

      const last =
        event.results[event.results.length - 1];

      if (last.isFinal) {
        setStatus("Processing...");

        setTimeout(() => {
          onResult(text.trim());
          onClose();
        }, 500);
      }
    };

    recognition.onerror = (event) => {
      if (event.error !== "aborted") {
        toast.error("Voice recognition failed.");
      }

      onClose();
    };

    recognition.onend = () => {};

    const escHandler = (e) => {
      if (e.key === "Escape") {
        recognition.stop();
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      escHandler
    );

    return () => {
      recognition.stop();

      window.removeEventListener(
        "keydown",
        escHandler
      );
    };
  }, [open, onClose, onResult]);

  return (
    <AnimatePresence>

      {open && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
          fixed
          inset-0
          z-[100]
          flex
          items-center
          justify-center
          bg-black/70
          backdrop-blur-md
          "
        >

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
            w-[430px]
            rounded-3xl
            border
            border-white/10
            bg-[#171717]
            p-8
            text-center
            shadow-2xl
            "
          >

            {/* Animated Microphone */}

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 0 0px rgba(16,163,127,.25)",
                  "0 0 55px rgba(16,163,127,.75)",
                  "0 0 0px rgba(16,163,127,.25)",
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.4,
              }}
              className="
              mx-auto
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-primary/20
              "
            >

              <HiMicrophone
                size={42}
                className="text-primary"
              />

            </motion.div>

            {/* Voice Wave Animation */}

            <VoiceAnimation />

            {/* Status */}

            <h2 className="mt-6 text-2xl font-bold text-white">
              {status}
            </h2>

            <p className="mt-3 text-zinc-400">
              Speak naturally. Your voice will be
              converted into a SQL prompt.
            </p>

            {/* Live Transcript */}

            {transcript && (

              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="
                mt-6
                rounded-xl
                border
                border-white/10
                bg-[#101010]
                p-4
                text-left
                text-sm
                text-zinc-300
                "
              >
                {transcript}
              </motion.div>

            )}

            {/* Cancel */}

            <button
              onClick={onClose}
              className="
              mt-8
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-white/10
              py-3
              text-zinc-300
              transition
              hover:bg-white/5
              "
            >

              <HiXMark size={20} />

              Cancel

            </button>

            <p className="mt-5 text-xs text-zinc-600">
              Press ESC to cancel
            </p>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}