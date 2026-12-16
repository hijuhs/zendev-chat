interface ChatAreaProps {
  selectedChannel: string;
}

export default function ChatArea({ selectedChannel }: ChatAreaProps) {
  return (
    <div className="flex-1 h-full flex flex-col bg-white">
      {/* Top Navbar */}
      <div className="px-4 py-2.5 border-b border-slate-200 flex items-center justify-between gap-3">
        <input
          type="text"
          placeholder="Search Zendev..."
          className="w-60 px-3 py-1.5 bg-slate-100 rounded-lg text-xs focus:outline-none"
        />

        <div className="flex items-center gap-3">
          <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">
            Check in
          </button>
          <span className="text-xs text-slate-600">Admin</span>
          <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-lg text-xs font-medium">
            Employee
          </span>
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center">
              FH
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-800 leading-none">Farid</p>
              <p className="text-[10px] text-slate-400">Viewing as employee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Header */}
      <div className="px-6 py-3 border-b border-slate-200 flex items-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
          {selectedChannel.slice(0, 2).toUpperCase()}
        </span>
        <div>
          <h3 className="font-bold text-slate-900 text-sm">{selectedChannel}</h3>
          <p className="text-xs text-slate-500">Zendev workspace</p>
        </div>
      </div>

      {/* Empty Messages Area */}
      <div className="flex-1 flex items-center justify-center text-xs text-slate-400">
        No messages here yet. Say something to start the conversation.
      </div>

      {/* Bottom Input UI */}
      <div className="p-4 border-t border-slate-200 flex gap-2">
        <input
          type="text"
          placeholder={`Message ${selectedChannel}`}
          className="flex-1 border border-slate-300 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-blue-600"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-semibold">
          Send
        </button>
      </div>
    </div>
  );
}