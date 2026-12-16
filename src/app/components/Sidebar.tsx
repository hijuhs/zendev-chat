"use client";
import { useState } from "react";

interface SidebarProps {
  selectedChannel: string;
  onSelectChannel: (name: string) => void;
  activeMenu: string;
  onSelectMenu: (menu: string) => void;
}

export default function Sidebar({
  selectedChannel,
  onSelectChannel,
  activeMenu,
  onSelectMenu,
}: SidebarProps) {
  const [tab, setTab] = useState("All");

  const channels = [
    { code: "ZT", name: "Zendev Team", msg: "Welcome to the team chat", time: "Yesterday", unread: 0 },
    { code: "AA", name: "Announcements", msg: "Pune office closed Monda...", time: "08:12", unread: 2 },
    { code: "PE", name: "Platform Eng", msg: "You: It does as long as the...", time: "10:52", unread: 7 },
  ];

  const dms = [
    { code: "PN", name: "Priyanka Nair", msg: "Sent the checklist branch", time: "09:40", unread: 1 },
    { code: "DV", name: "Dmitri Volkov", msg: "Retry queue drains before...", time: "10:52", unread: 0 },
  ];

  const filteredChannels = channels.filter((c) => {
    if (tab === "Unread") return c.unread > 0;
    if (tab === "DMs") return false;
    return true;
  });

  const filteredDms = dms.filter((d) => {
    if (tab === "Unread") return d.unread > 0;
    if (tab === "Channels") return false;
    return true;
  });

  return (
    <div className="flex h-full">
      {/* Left Workspace Strip (Simple W, ZD, CMC) */}
      <div className="w-14 bg-slate-100 border-r border-slate-200 flex flex-col justify-between items-center py-3">
        <div className="flex flex-col items-center gap-3">
          <span className="font-bold text-lg text-slate-900">W</span>
          <div className="w-9 h-9 bg-white border-2 border-blue-600 text-slate-900 rounded-xl flex items-center justify-center text-xs font-bold">
            ZD
          </div>
          <div className="w-9 h-9 bg-slate-200 text-slate-600 rounded-xl flex items-center justify-center text-xs font-bold">
            CMC
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="text-slate-400 text-lg">+</span>
          <div className="w-8 h-8 bg-slate-200 text-slate-700 rounded-full flex items-center justify-center text-xs font-bold">
            FH
          </div>
        </div>
      </div>

      {/* Main Sidebar */}
      <div className="w-72 bg-slate-50 border-r border-slate-200 flex flex-col justify-between">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-4 pt-4 pb-2">
            <h2 className="font-bold text-base text-slate-900">Zendev</h2>
            <p className="text-xs text-slate-500">Member</p>
          </div>

          {/* All / Unread / DMs / Channels Tabs */}
          <div className="flex gap-1 px-3 py-2 border-b border-slate-200">
            {["All", "Unread", "DMs", "Channels"].map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`px-2 py-1 rounded-md text-xs font-medium ${
                  tab === item ? "bg-blue-100 text-blue-700" : "text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Channels & DMs List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredChannels.map((ch) => (
              <button
                key={ch.name}
                onClick={() => {
                  onSelectChannel(ch.name);
                  onSelectMenu("Chat");
                }}
                className={`w-full flex items-center gap-2.5 p-2 rounded-lg text-left ${
                  selectedChannel === ch.name ? "bg-slate-200" : "hover:bg-slate-200"
                }`}
              >
                <span className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                  {ch.code}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-xs font-semibold text-slate-800 truncate">{ch.name}</p>
                    <span className="text-xs text-slate-400">{ch.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{ch.msg}</p>
                </div>
                {ch.unread > 0 && (
                  <span className="bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                    {ch.unread}
                  </span>
                )}
              </button>
            ))}

            {filteredDms.map((dm) => (
              <button
                key={dm.name}
                onClick={() => {
                  onSelectChannel(dm.name);
                  onSelectMenu("Chat");
                }}
                className={`w-full flex items-center gap-2.5 p-2 rounded-lg text-left ${
                  selectedChannel === dm.name ? "bg-slate-200" : "hover:bg-slate-200"
                }`}
              >
                <span className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                  {dm.code}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-xs font-semibold text-slate-800 truncate">{dm.name}</p>
                    <span className="text-xs text-slate-400">{dm.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{dm.msg}</p>
                </div>
                {dm.unread > 0 && (
                  <span className="bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                    {dm.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        {/* Bottom Menu */}
        <div className="border-t border-slate-200 p-2 flex flex-col gap-1">
          {["Chat", "Meet", "Projects", "People"].map((menu) => (
            <button
             key={menu}
             onClick={() => onSelectMenu(menu)}
             className={`text-left px-3 py-2 rounded-lg text-xs font-medium ${
             activeMenu === menu
             ? "bg-slate-200 text-slate-900 font-semibold"
             : "text-slate-600 hover:bg-slate-200"
            }`}
             >
               {menu}
            </button>
          )
          )
          }
          </div>
  </div>
</div>
  )
}