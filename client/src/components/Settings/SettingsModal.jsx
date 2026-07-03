import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";
import { useSettings } from "../../context/SettingsContext";
import SettingItem from "./SettingItem";
import SelectBox from "./SelectBox";
import ToggleSwitch from "./ToggleSwitch";

export default function SettingsModal({ open, onClose }) {
  const { settings, updateSetting } = useSettings();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed left-1/2 top-1/2 z-50 w-[95%] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-white/10 bg-[#141414] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-8 py-6">
              <div>
                <h2 className="text-2xl font-bold text-white">Settings</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Configure SQL Copilot AI
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <HiXMark size={24} />
              </button>
            </div>

            <div className="space-y-6 px-8 py-6">
              <SettingItem
                title="Database"
                description="Choose your SQL dialect."
              >
                <SelectBox
                  value={settings.database}
                  onChange={(value) =>
                    updateSetting("database", value)
                  }
                  options={[
                    "MySQL",
                    "PostgreSQL",
                    "SQLite",
                    "SQL Server",
                    "Oracle",
                  ]}
                />
              </SettingItem>

              <SettingItem
                title="AI Model"
                description="Choose which AI model to use."
              >
                <SelectBox
                  value={settings.model}
                  onChange={(value) =>
                    updateSetting("model", value)
                  }
                  options={[
                    "Gemini 2.5 Flash",
                    "Gemini 2.5 Pro",
                    "GPT-4.1",
                    "Claude Sonnet",
                  ]}
                />
              </SettingItem>

              <SettingItem
                title="Dark Mode"
                description="Enable dark appearance."
              >
                <ToggleSwitch
                  checked={settings.theme === "dark"}
                  onChange={(checked) =>
                    updateSetting(
                      "theme",
                      checked ? "dark" : "light"
                    )
                  }
                />
              </SettingItem>

              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Backend URL
                </label>

                <input
                  value={settings.backend}
                  onChange={(e) =>
                    updateSetting("backend", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#181818] px-4 py-3 text-white outline-none transition focus:border-primary"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 px-8 py-5">
              <button
                onClick={onClose}
                className="rounded-xl border border-white/10 px-5 py-2.5 text-white transition hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={onClose}
                className="rounded-xl bg-primary px-6 py-2.5 font-medium text-white transition hover:brightness-110"
              >
                Save
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}