import React, { useState, useEffect, useRef } from 'react';
import { MdSend, MdCircle } from 'react-icons/md';
import { fetchContacts, fetchThread, sendMessage } from '../api.js';

const CURRENT_USER_ID = 2;

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500',
  'bg-pink-500', 'bg-yellow-500', 'bg-red-500',
];

function getAvatarColor(id) {
  return AVATAR_COLORS[id % AVATAR_COLORS.length];
}

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

function Avatar({ initials, id, size = 10, online }) {
  const bg = getAvatarColor(id);
  return (
    <div className="relative shrink-0">
      <div className={`w-${size} h-${size} rounded-full ${bg} flex items-center justify-center text-white text-xs font-bold`}>
        {initials}
      </div>
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${online ? 'bg-green-400' : 'bg-gray-300'}`} />
      )}
    </div>
  );
}

export default function MessagesPage() {
  const [contacts,   setContacts]   = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  const [thread,     setThread]     = useState([]);
  const [input,      setInput]      = useState('');
  const [sending,    setSending]    = useState(false);
  const [loading,    setLoading]    = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    fetchContacts()
      .then(data => { setContacts(data); if (data.length) setActiveContact(data[0]); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeContact) return;
    // AbortController guards against stale responses when switching contacts rapidly
    const controller = new AbortController();
    fetchThread(activeContact.id)
      .then(data => { if (!controller.signal.aborted) setThread(data); })
      .catch(() => { if (!controller.signal.aborted) setThread([]); });
    return () => controller.abort();
  }, [activeContact]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread]);

  const handleSend = async () => {
    if (!input.trim() || !activeContact || sending) return;
    setSending(true);
    try {
      const msg = await sendMessage(activeContact.id, input.trim());
      setThread(prev => [...prev, msg]);
      setInput('');
      setContacts(prev => prev.map(c =>
        c.id === activeContact.id ? { ...c, lastMessage: msg.text, lastTs: msg.ts } : c
      ));
    } catch {
      // send failed silently; could show a toast here
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)] min-h-[500px]">
      {/* Contact list */}
      <div className="w-64 shrink-0 card flex flex-col p-0 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-800">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            Array.from({length:4}).map((_,i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50">
                <div className="w-9 h-9 rounded-full bg-gray-100 animate-pulse shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-gray-100 rounded animate-pulse w-2/3" />
                  <div className="h-2 bg-gray-100 rounded animate-pulse w-full" />
                </div>
              </div>
            ))
          ) : contacts.map(c => {
            const isActive = activeContact?.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveContact(c)}
                className={`w-full flex items-center gap-3 px-4 py-3 border-b border-gray-50 text-left transition-colors
                  ${isActive ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              >
                <Avatar initials={c.avatar} id={c.id} size={9} online={c.online} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold truncate ${isActive ? 'text-blue-700' : 'text-gray-800'}`}>{c.name}</span>
                    {c.lastTs && <span className="text-[9px] text-gray-400 shrink-0 ml-1">{formatDate(c.lastTs)}</span>}
                  </div>
                  {c.lastMessage && (
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">{c.lastMessage}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat window */}
      <div className="flex-1 card flex flex-col p-0 overflow-hidden">
        {!activeContact ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-gray-400">Select a contact</p>
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 shrink-0">
              <Avatar initials={activeContact.avatar} id={activeContact.id} size={9} online={activeContact.online} />
              <div>
                <p className="text-sm font-semibold text-gray-800">{activeContact.name}</p>
                <p className="flex items-center gap-1 text-[10px] text-gray-400">
                  <MdCircle size={8} className={activeContact.online ? 'text-green-400' : 'text-gray-300'} />
                  {activeContact.online ? 'Online' : 'Offline'} · {activeContact.role}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
              {thread.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-xs text-gray-300">No messages yet. Say hi!</p>
                </div>
              ) : thread.map((msg, idx) => {
                const isMe = msg.senderId === CURRENT_USER_ID;
                const showDate = idx === 0 || formatDate(thread[idx-1].ts) !== formatDate(msg.ts);
                return (
                  <React.Fragment key={msg.id}>
                    {showDate && (
                      <div className="flex items-center gap-2 my-2">
                        <div className="flex-1 h-px bg-gray-100" />
                        <span className="text-[9px] text-gray-400 font-medium">{formatDate(msg.ts)}</span>
                        <div className="flex-1 h-px bg-gray-100" />
                      </div>
                    )}
                    <div className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                      {!isMe && <Avatar initials={activeContact.avatar} id={activeContact.id} size={7} />}
                      <div className={`max-w-[68%] px-3 py-2 rounded-2xl text-xs leading-relaxed
                        ${isMe
                          ? 'bg-blue-500 text-white rounded-br-sm'
                          : 'bg-gray-100 text-gray-700 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                        <div className={`text-[9px] mt-1 ${isMe ? 'text-blue-200 text-right' : 'text-gray-400'}`}>
                          {formatTime(msg.ts)}
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100 shrink-0">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Message ${activeContact.name}…`}
                className="flex-1 text-xs px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || sending}
                className="p-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <MdSend size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
