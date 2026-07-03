import { useEffect, useRef } from "react";
import { useChat } from "../../context/ChatContext";

import ChatMessage from "./ChatMessage";
import WelcomeScreen from "./WelcomeScreen";
import PromptBox from "./PromptBox";
import TypingIndicator from "../common/TypingIndicator";

export default function ChatWindow() {
  const { activeConversation, loading } = useChat();

  const bottomRef = useRef(null);

  const messages = activeConversation?.messages || [];

  useEffect(() => {
    const timeout = setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }, 50);

    return () => clearTimeout(timeout);
  }, [messages.length, loading]);

  return (
    <div className="flex h-full flex-col bg-[#0D0D0D]">

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto">

        {messages.length === 0 ? (
          // ✅ THIS BRINGS BACK YOUR CARDS UI
          <WelcomeScreen />
        ) : (
          <div className="mx-auto w-full max-w-5xl px-6 py-8 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {loading && <TypingIndicator />}

            <div ref={bottomRef} />
          </div>
        )}

      </div>

      {/* INPUT */}
      <div className="border-t border-white/10 bg-[#0D0D0D]/90 backdrop-blur">
        <PromptBox />
      </div>

    </div>
  );
}