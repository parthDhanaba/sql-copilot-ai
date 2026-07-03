import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const ChatContext = createContext();
export const useChat = () => useContext(ChatContext);

const API = "http://localhost:5000/api/sql";
const STORAGE_KEY = "sql-copilot-chats";
const ACTIVE_CHAT_KEY = "active-chat-id";

export const ChatProvider = ({ children }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);

  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeId, setActiveId] = useState(() => {
    return localStorage.getItem(ACTIVE_CHAT_KEY) || null;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    if (activeId) localStorage.setItem(ACTIVE_CHAT_KEY, activeId);
  }, [activeId]);

  const activeConversation =
    conversations.find((c) => c.id === activeId) || null;

  const createNewChat = () => {
    const chat = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
    };
    setConversations((p) => [chat, ...p]);
    setActiveId(chat.id);
    setPrompt("");
  };

  const selectConversation = (id) => setActiveId(id);

  const deleteConversation = (id) => {
    setConversations((p) => {
      const updated = p.filter((c) => c.id !== id);
      if (activeId === id) setActiveId(updated[0]?.id || null);
      return updated;
    });
  };

  const renameConversation = (id, newTitle) => {
    if (!newTitle.trim()) return;
    setConversations((p) =>
      p.map((c) =>
        c.id === id ? { ...c, title: newTitle.trim() } : c
      )
    );
  };

  const updateConversation = (chatId, messages) => {
    setConversations((p) =>
      p.map((c) =>
        c.id === chatId
          ? {
              ...c,
              title:
                c.title === "New Chat"
                  ? messages[0]?.content?.slice(0, 30) || "New Chat"
                  : c.title,
              messages,
            }
          : c
      )
    );
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const sendMessage = async (text, type = "generate") => {
    if (!text.trim()) return;

    let chat = conversations.find((c) => c.id === activeId);

    if (!chat) {
      chat = {
        id: Date.now().toString(),
        title: text.slice(0, 30),
        messages: [],
      };
      setConversations((p) => [chat, ...p]);
      setActiveId(chat.id);
    }

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    const userMessages = [...(chat.messages || []), userMessage];
    updateConversation(chat.id, userMessages);

    setPrompt("");
    setLoading(true);
    setTyping(true);

    try {
      const endpoint = type;

      const res = await axios.post(`${API}/${endpoint}`, {
        prompt: text,
      });

      // ✅ FIXED RESPONSE STRUCTURE
      const data = res.data?.data || res.data || {};

      const explanation = data.explanation || "";
      const sql = data.sql || "";

      let aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        explanation: "",
        sql: "",
      };

      updateConversation(chat.id, [...userMessages, aiMessage]);

      await sleep(300);

      // stream explanation
      let exp = "";
      for (let i = 0; i < explanation.length; i += 3) {
        exp += explanation.slice(i, i + 3);

        updateConversation(chat.id, [
          ...userMessages,
          { ...aiMessage, explanation: exp },
        ]);

        await sleep(8);
      }

      await sleep(150);

      // stream SQL
      let sqlText = "";
      for (let i = 0; i < sql.length; i += 3) {
        sqlText += sql.slice(i, i + 3);

        updateConversation(chat.id, [
          ...userMessages,
          { ...aiMessage, explanation: exp, sql: sqlText },
        ]);

        await sleep(6);
      }
    } catch (err) {
      updateConversation(chat.id, [
        ...userMessages,
        {
          id: Date.now() + 1,
          role: "assistant",
          explanation: "Backend connection failed",
          sql: "",
        },
      ]);
    }

    setLoading(false);
    setTyping(false);
  };

  return (
    <ChatContext.Provider
      value={{
        prompt,
        setPrompt,
        loading,
        typing,
        conversations,
        activeConversation,
        createNewChat,
        selectConversation,
        deleteConversation,
        renameConversation,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};