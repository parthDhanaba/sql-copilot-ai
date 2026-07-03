import { motion } from "framer-motion";
import {
  FiUsers,
  FiTrendingUp,
  FiDollarSign,
  FiZap,
  FiAlertCircle,
  FiRepeat,
} from "react-icons/fi";

import { useChat } from "../../context/ChatContext";

const suggestions = [
  {
    icon: FiUsers,
    title: "Show all users",
    hint: "SELECT with ordering",
  },
  {
    icon: FiTrendingUp,
    title: "Top selling products",
    hint: "Joins + aggregates",
  },
  {
    icon: FiDollarSign,
    title: "Monthly Revenue",
    hint: "Time-series analytics",
  },
  {
    icon: FiZap,
    title: "Optimize SQL Query",
    hint: "Rewrite for speed",
  },
  {
    icon: FiAlertCircle,
    title: "Fix SQL Errors",
    hint: "Diagnose & correct",
  },
  {
    icon: FiRepeat,
    title: "Convert MySQL to PostgreSQL",
    hint: "Dialect translation",
  },
];

export default function SuggestionCards() {
  const { setPrompt } = useChat();

  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

      {suggestions.map((item, index) => {

        const Icon = item.icon;

        return (

          <motion.button
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setPrompt(item.title)}
            className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-left transition hover:border-primary/40 hover:bg-card/80"
          >

            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary transition group-hover:bg-primary/15">

              <Icon className="h-5 w-5" />

            </div>

            <div className="min-w-0">

              <h3 className="truncate text-sm font-medium">
                {item.title}
              </h3>

              <p className="truncate text-xs text-muted-foreground">
                {item.hint}
              </p>

            </div>

          </motion.button>

        );

      })}

    </div>
  );
}