import { useState } from "react";

import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";
import Navbar from "./Navbar";
import ChatWindow from "../chat/ChatWindow";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0D0D0D] text-white overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <MobileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN AREA */}
      <main className="flex flex-1 flex-col min-w-0">

        {/* NAVBAR */}
        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* 🔥 FIX IS HERE (REMOVE overflow-hidden WRAPPER) */}
        <div className="flex-1 relative">
          <ChatWindow />
        </div>

      </main>
    </div>
  );
}