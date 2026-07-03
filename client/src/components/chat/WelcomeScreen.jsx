import { useChat } from "../../context/ChatContext";
import {
  HiCircleStack,
  HiChartBar,
  HiBolt,
  HiBugAnt,
  HiArrowPath,
  HiSparkles,
} from "react-icons/hi2";

const suggestions = [
  {
    icon: HiCircleStack,
    title: "Generate SQL",
    prompt: "Generate SQL to fetch all active users",
  },
  {
    icon: HiChartBar,
    title: "Analytics Query",
    prompt: "Generate a monthly revenue report grouped by month",
  },
  {
    icon: HiBolt,
    title: "Optimize Query",
    prompt: "Optimize this SQL query for better performance",
  },
  {
    icon: HiBugAnt,
    title: "Fix SQL Errors",
    prompt: "Fix my SQL syntax error",
  },
  {
    icon: HiArrowPath,
    title: "Convert SQL",
    prompt: "Convert MySQL query to PostgreSQL",
  },
  {
    icon: HiSparkles,
    title: "Explain Query",
    prompt: "Explain this SQL query",
  },
];

export default function WelcomeScreen() {
  const { sendMessage } = useChat();

  return (
    <div className="h-full w-full flex items-center justify-center">
      
      {/* CENTER GRID ONLY */}
      <div className="w-full max-w-5xl flex flex-col items-center">

        {/* CARDS */}
        <div className="grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-3 px-4">
          {suggestions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                onClick={() => sendMessage(item.prompt)}
                className="rounded-2xl border border-[#2A2A2A] bg-[#171717] p-6 text-left hover:bg-[#1D1D1D] transition"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                  <Icon className="text-white text-lg" />
                </div>

                <h3 className="text-white font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 mt-1">
                  {item.prompt}
                </p>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}