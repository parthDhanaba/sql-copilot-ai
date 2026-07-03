import { motion } from "framer-motion";

export default function EditableSQL({
  value,
  onChange,
}) {
  return (
    <motion.textarea
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      spellCheck={false}
      className="
      w-full
      min-h-[320px]
      resize-none
      rounded-xl
      border
      border-white/10
      bg-[#101010]
      p-5
      font-mono
      text-sm
      leading-7
      text-white
      outline-none
      "
    />
  );
}