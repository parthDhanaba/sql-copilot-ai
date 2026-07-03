import { AnimatePresence, motion } from "framer-motion";
import {
  HiXMark,
  HiPlus,
  HiChatBubbleLeftRight,
  HiTrash,
} from "react-icons/hi2";

import { useChat } from "../../context/ChatContext";

export default function MobileSidebar({
  open,
  onClose,
}) {
  const {
    conversations,
    activeConversation,
    createConversation,
    setActiveConversation,
    deleteConversation,
  } = useChat();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />

          {/* Sidebar */}

          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 28,
            }}
            className="fixed left-0 top-0 z-50 flex h-screen w-80 flex-col border-r border-[#2A2A2A] bg-[#111111] lg:hidden"
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-[#2A2A2A] p-5">

              <div>
                <h2 className="text-lg font-bold text-white">
                  SQL Copilot
                </h2>

                <p className="text-xs text-zinc-500">
                  AI SQL Assistant
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-xl p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <HiXMark size={22} />
              </button>

            </div>

            {/* New Chat */}

            <div className="p-4">

              <button
                onClick={() => {
                  createConversation();
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-medium text-white transition hover:brightness-110"
              >
                <HiPlus size={20} />
                New Chat
              </button>

            </div>

            {/* Chats */}

            <div className="mt-6 flex-1 overflow-y-auto px-3">

              <p className="mb-3 px-2 text-xs uppercase tracking-widest text-zinc-500">
                Recent Chats
              </p>

              <div className="space-y-2">

                {conversations.map((chat) => {

                  const active =
                    activeConversation?.id === chat.id;

                  return (

                    <div
                      key={chat.id}
                      className={`
                        flex
                        items-center
                        justify-between
                        rounded-xl
                        transition
                        ${
                          active
                            ? "border border-primary/30 bg-primary/10"
                            : "hover:bg-white/5"
                        }
                      `}
                    >

                      <button
                        onClick={() => {
                          setActiveConversation(chat);
                          onClose();
                        }}
                        className="flex flex-1 items-center gap-3 p-3 text-left"
                      >

                        <HiChatBubbleLeftRight
                          className="text-zinc-400"
                          size={20}
                        />

                        <div className="min-w-0">

                          <p className="truncate text-sm text-white">
                            {chat.title}
                          </p>

                          <p className="text-xs text-zinc-500">
                            {chat.messages.length} messages
                          </p>

                        </div>

                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConversation(chat.id);
                        }}
                        className="mr-2 rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/20 hover:text-red-400"
                      >
                        <HiTrash size={16} />
                      </button>

                    </div>

                  );

                })}

              </div>

            </div>

            {/* Footer */}

            <div className="border-t border-[#2A2A2A] p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-semibold text-white">
                  P
                </div>

                <div>

                  <h3 className="text-sm font-semibold text-white">
                    Parth
                  </h3>

                  <p className="text-xs text-zinc-500">
                    Free Plan
                  </p>

                </div>

              </div>

            </div>

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
