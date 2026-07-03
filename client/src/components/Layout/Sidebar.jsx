import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Menu } from "@headlessui/react";

import {
  HiBars3BottomLeft,
  HiPlus,
  HiOutlineChatBubbleLeftRight,
  HiEllipsisHorizontal,
  HiPencil,
  HiTrash,
} from "react-icons/hi2";

import { useChat } from "../../context/ChatContext";

export default function Sidebar({ collapsed, setCollapsed }) {
  const {
    conversations,
    activeConversation,
    createNewChat,
    selectConversation,
    deleteConversation,
    renameConversation,
  } = useChat();

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);

  const filteredChats = conversations.filter((chat) =>
    chat.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 300 }}
      transition={{ duration: 0.25 }}
      className="hidden lg:flex flex-col h-screen bg-[#0B0B0F] border-r border-white/5"
    >
      {/* HEADER */}
      <div className="px-5 py-5 border-b border-white/5">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div>
              <h1 className="text-lg font-semibold text-white">
                SQL Copilot
              </h1>
              <p className="text-xs text-zinc-500">
                AI SQL Assistant
              </p>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-white/10 text-zinc-400"
          >
            <HiBars3BottomLeft size={20} />
          </button>
        </div>

        <button
          onClick={createNewChat}
          className="mt-4 w-full flex items-center justify-center gap-2
          rounded-xl bg-white/5 border border-white/10
          py-2.5 text-sm text-white hover:bg-white/10 transition"
        >
          <HiPlus size={18} />
          {!collapsed && "New Chat"}
        </button>
      </div>

      {/* SEARCH */}
      {!collapsed && (
        <div className="px-4 py-4">
          <input
            ref={searchRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chats..."
            className="w-full bg-white/5 border border-white/10
            rounded-xl py-2.5 px-3 text-sm text-white
            outline-none focus:border-white/20"
          />
        </div>
      )}

      {/* RECENT BADGE */}
      {!collapsed && (
        <div className="px-4 mb-2">
          <div className="inline-flex items-center rounded-md bg-white/5 border border-white/10 px-2 py-1">
            <span className="text-[11px] font-semibold tracking-wider text-zinc-300 uppercase">
              Recent
            </span>
          </div>
        </div>
      )}

      {/* CHAT LIST */}
      <div className="flex-1 overflow-y-auto px-3">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
            <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-3 text-zinc-400">
              💬
            </div>

            <p className="text-sm text-zinc-200 font-medium">
              No chats yet
            </p>

            <p className="text-xs text-zinc-500 mt-1">
              Start a conversation to generate SQL
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredChats.map((chat) => {
              const active = activeConversation?.id === chat.id;

              return (
                <motion.div
                  key={chat.id}
                  whileHover={{ x: 2 }}
                  className={`group flex items-center justify-between px-3 py-2 rounded-lg transition ${
                    active
                      ? "bg-white/10 border-l-2 border-primary"
                      : "hover:bg-white/5"
                  }`}
                >
                  <button
                    onClick={() => selectConversation(chat.id)}
                    className="flex items-center gap-3 w-full text-left"
                  >
                    <HiOutlineChatBubbleLeftRight
                      size={16}
                      className="text-zinc-400 shrink-0"
                    />

                    <p className="text-sm text-white truncate">
                      {chat.title}
                    </p>
                  </button>

                  <Menu as="div" className="relative">
                    <Menu.Button className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500">
                      <HiEllipsisHorizontal size={18} />
                    </Menu.Button>

                    <Menu.Items className="absolute right-0 mt-2 w-40 bg-[#15151A] border border-white/10 rounded-xl p-2">
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={() => {
                              setEditingId(chat.id);
                              setTitle(chat.title);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                              active ? "bg-white/10" : ""
                            }`}
                          >
                            Rename
                          </button>
                        )}
                      </Menu.Item>

                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={() => deleteConversation(chat.id)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm text-red-400 ${
                              active ? "bg-red-500/10" : ""
                            }`}
                          >
                            Delete
                          </button>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Menu>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="border-t border-white/5 px-4 py-4 bg-black/40">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
            P
          </div>

          {!collapsed && (
            <div>
              <p className="text-sm text-white">Parth</p>
              <p className="text-xs text-zinc-500">Free Plan</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}