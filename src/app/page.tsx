"use client";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";

export default function Home() {
  const [selectedChannel, setSelectedChannel] = useState("Zendev Team");
  const [activeMenu, setActiveMenu] = useState("Chat");

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        selectedChannel={selectedChannel}
        onSelectChannel={setSelectedChannel}
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
      />
      <ChatArea selectedChannel={selectedChannel} />
    </div>
  );
}