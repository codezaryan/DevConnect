import React, { useState, useMemo } from 'react'
import { Search, MessageCircleOff } from 'lucide-react'

// Placeholder data shape — swap for real matches/conversations from your API.
// match: { id, name, photoUrl, lastMessage, timestamp, unread, isNew, online }
const mockMatches = [
    { id: 1, name: 'Riya', photoUrl: '', isNew: true, online: true },
    { id: 2, name: 'Aditya', photoUrl: '', isNew: true, online: false },
    { id: 3, name: 'Sana', photoUrl: '', isNew: true, online: true },
]

const mockConversations = [
    { id: 1, name: 'Riya', photoUrl: '', lastMessage: 'Hey, loved your DevTinder project!', timestamp: '2m', unread: true, online: true },
    { id: 4, name: 'Karan', photoUrl: '', lastMessage: 'Are you free for a pairing session tomorrow?', timestamp: '1h', unread: true, online: false },
    { id: 5, name: 'Meera', photoUrl: '', lastMessage: 'Haha yeah React Native setup is a nightmare 😅', timestamp: '3h', unread: false, online: true },
    { id: 6, name: 'Ishaan', photoUrl: '', lastMessage: 'Sent you the repo link', timestamp: '1d', unread: false, online: false },
]

function Avatar({ name, photoUrl, size = 'w-12 h-12', online = false }) {
    return (
        <div className="relative shrink-0">
            {photoUrl ? (
                <img src={photoUrl} alt={name} className={`${size} rounded-full object-cover`} />
            ) : (
                <div className={`${size} rounded-full bg-[var(--color-signal)] flex items-center justify-center text-white font-semibold`}>
                    {name?.[0] || '?'}
                </div>
            )}
            {online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[var(--color-merge)] border-2 border-[var(--color-surface)]" />
            )}
        </div>
    )
}

export default function Aside({ matches = mockMatches, conversations = mockConversations, activeId, onSelect }) {
    const [query, setQuery] = useState('')

    const filtered = useMemo(() => {
        if (!query.trim()) return conversations
        return conversations.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    }, [query, conversations])

    return (
        <aside className="hidden md:flex md:flex-col h-screen w-96 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-surface)]">
            {/* Header */}
            <div className="px-4 pt-4 pb-3">
                <h2 className="text-[var(--color-ink)] font-bold text-lg font-[var(--font-display,inherit)]">Messages</h2>
            </div>

            {/* Search */}
            <div className="px-4 pb-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--color-surface-hover)] border border-[var(--color-border)]">
                    <Search size={15} strokeWidth={2} className="text-[var(--color-muted)] shrink-0" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search matches"
                        className="bg-transparent outline-none text-sm text-[var(--color-ink)] placeholder:text-[var(--color-faint)] w-full"
                    />
                </div>
            </div>

            {/* New matches strip */}
            {matches.length > 0 && (
                <div className="px-4 pb-4">
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-2.5">
                        New matches
                    </p>
                    <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {matches.map((m) => (
                            <button
                                key={m.id}
                                onClick={() => onSelect?.(m.id)}
                                className="flex flex-col items-center gap-1 shrink-0 w-14 group"
                            >
                <span className="p-[2px] rounded-full bg-gradient-to-br from-[var(--color-match)] to-[var(--color-signal)]">
                  <span className="block p-[2px] rounded-full bg-[var(--color-surface)]">
                    <Avatar name={m.name} photoUrl={m.photoUrl} size="w-12 h-12" online={m.online} />
                  </span>
                </span>
                                <span className="text-[11px] text-[var(--color-muted)] group-hover:text-[var(--color-ink)] transition-colors truncate w-full text-center">
                  {m.name}
                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="border-t border-[var(--color-border)]" />

            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto">
                {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-2">
                        <MessageCircleOff size={28} strokeWidth={1.5} className="text-[var(--color-faint)]" />
                        <p className="text-sm text-[var(--color-muted)]">
                            {query ? 'No matches found' : "No messages yet — go make some matches!"}
                        </p>
                    </div>
                ) : (
                    <ul>
                        {filtered.map((c) => {
                            const isActive = activeId === c.id
                            return (
                                <li key={c.id}>
                                    <button
                                        onClick={() => onSelect?.(c.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 transition-colors text-left ${
                                            isActive ? 'bg-[var(--color-surface-hover)]' : 'hover:bg-[var(--color-surface-hover)]'
                                        }`}
                                    >
                                        <Avatar name={c.name} photoUrl={c.photoUrl} online={c.online} />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm truncate ${c.unread ? 'font-semibold text-[var(--color-ink)]' : 'font-medium text-[var(--color-ink)]'}`}>
                          {c.name}
                        </span>
                                                <span className="text-[11px] text-[var(--color-faint)] shrink-0">{c.timestamp}</span>
                                            </div>
                                            <p className={`text-xs truncate mt-0.5 ${c.unread ? 'text-[var(--color-ink)] font-medium' : 'text-[var(--color-muted)]'}`}>
                                                {c.lastMessage}
                                            </p>
                                        </div>
                                        {c.unread && <span className="w-2 h-2 rounded-full bg-[var(--color-match)] shrink-0" />}
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
        </aside>
    )
}