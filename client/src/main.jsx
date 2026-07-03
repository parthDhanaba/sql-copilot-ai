import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App";

import { ChatProvider } from "./context/ChatContext";
import { SettingsProvider } from "./context/SettingsContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <SettingsProvider>

      <ChatProvider>

        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={12}
          containerStyle={{
            top: 20,
            right: 20,
          }}
          toastOptions={{
            duration: 2500,

            style: {
              background: "#171717",
              color: "#ffffff",
              border: "1px solid #2A2A2A",
              borderRadius: "12px",
              padding: "14px 16px",
              fontSize: "14px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
            },

            success: {
              iconTheme: {
                primary: "#10A37F",
                secondary: "#ffffff",
              },
            },

            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#ffffff",
              },
            },
          }}
        />

        <App />

      </ChatProvider>

    </SettingsProvider>

  </React.StrictMode>
);