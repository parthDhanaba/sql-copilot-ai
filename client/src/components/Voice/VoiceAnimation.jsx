import { motion } from "framer-motion";

const bars = [
  22, 38, 28, 48, 62, 48, 28, 38, 22,
];

export default function VoiceAnimation() {
  return (
    <div className="mt-8 flex h-16 items-end justify-center gap-[6px]">

      {bars.map((height, index) => (

        <motion.div
          key={index}
          className="
            w-[5px]
            rounded-full
            bg-primary
            shadow-[0_0_10px_rgba(16,163,127,0.55)]
          "
          animate={{
            height: [
              height * 0.35,
              height,
              height * 0.55,
              height * 0.9,
              height * 0.45,
              height,
              height * 0.35,
            ],

            opacity: [
              0.45,
              1,
              0.7,
              1,
              0.45,
            ],
          }}
          transition={{
            duration: 1 + index * 0.08,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: index * 0.06,
          }}
        />

      ))}

    </div>
  );
}