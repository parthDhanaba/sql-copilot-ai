import { createContext, useContext, useState } from "react";

const PromptContext = createContext();

export const usePrompt = () => useContext(PromptContext);

export const PromptProvider = ({ children }) => {
  const [prompt, setPrompt] = useState("");

  const clearPrompt = () => {
    setPrompt("");
  };

  return (
    <PromptContext.Provider
      value={{
        prompt,
        setPrompt,
        clearPrompt,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
};