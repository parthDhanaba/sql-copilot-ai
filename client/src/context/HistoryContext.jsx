import { createContext, useContext, useState } from "react";

const HistoryContext = createContext();

export const useHistory = () => useContext(HistoryContext);

export const HistoryProvider = ({ children }) => {
  const [history, setHistory] = useState([]);

  const addHistory = (chat) => {
    setHistory((prev) => [chat, ...prev]);
  };

  const deleteHistory = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <HistoryContext.Provider
      value={{
        history,
        addHistory,
        deleteHistory,
        clearHistory,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
};