import { useState } from "react";
import { motion } from "framer-motion";
import { HiBars3, HiCog6Tooth } from "react-icons/hi2";
import SettingsModal from "../Settings/SettingsModal";

export default function Navbar({ onMenuClick }) {
  const [openSettings, setOpenSettings] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="relative flex h-16 items-center border-b border-[#2A2A2A] bg-[#111111]/90 backdrop-blur-xl"
      >
        {/* LEFT MENU */}
        <div className="absolute left-4">
          <button
            onClick={onMenuClick}
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <HiBars3 size={22} />
          </button>
        </div>

        {/* CENTER TITLE (FIXED PERFECT CENTER) */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <h1 className="text-lg font-bold text-white">
            SQL Copilot AI
          </h1>
          <p className="text-xs text-zinc-500">
            AI SQL Assistant
          </p>
        </div>

        {/* RIGHT SETTINGS */}
        <div className="absolute right-4">
          <button
            onClick={() => setOpenSettings(true)}
            className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <HiCog6Tooth size={22} />
          </button>
        </div>
      </motion.header>

      <SettingsModal
        open={openSettings}
        onClose={() => setOpenSettings(false)}
      />
    </>
  );
}