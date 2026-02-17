"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search, Send, MoreVertical, Phone, Video, Paperclip, Image as ImageIcon, Smile, ChevronLeft } from "lucide-react";

export default function MessagesPage() {
    const [selectedConversationId, setSelectedConversationId] = useState<number | null>(1);
    const [messageInput, setMessageInput] = useState("");
    const [mobileView, setMobileView] = useState("list"); // 'list' or 'chat'

    // Mock Data
    const [conversations, setConversations] = useState([
        {
            id: 1,
            candidate: "Sarah Jenkins",
            role: "Product Designer",
            avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random",
            lastMessage: "Thanks for scheduling the interview!",
            time: "10:30 AM",
            unread: 2,
            status: "online",
            messages: [
                { id: 1, sender: "them", text: "Hi, I'm looking forward to our interview.", time: "10:00 AM" },
                { id: 2, sender: "me", text: "Hi Sarah! We are excited to meet you too.", time: "10:15 AM" },
                { id: 3, sender: "them", text: "Do I need to prepare anything specific?", time: "10:25 AM" },
                { id: 4, sender: "them", text: "Thanks for scheduling the interview!", time: "10:30 AM" }
            ]
        },
        {
            id: 2,
            candidate: "Michael Chen",
            role: "Frontend Developer",
            avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=random",
            lastMessage: "I've attached my updated portfolio.",
            time: "Yesterday",
            unread: 0,
            status: "offline",
            messages: [
                { id: 1, sender: "me", text: "Hello Michael, could you send your latest portfolio?", time: "Yesterday" },
                { id: 2, sender: "them", text: "Sure, I've attached my updated portfolio.", time: "Yesterday" }
            ]
        },
        {
            id: 3,
            candidate: "Emily Davis",
            role: "Marketing Manager",
            avatar: "https://ui-avatars.com/api/?name=Emily+Davis&background=random",
            lastMessage: "Is the position still open?",
            time: "Mon",
            unread: 0,
            status: "online",
            messages: [
                { id: 1, sender: "them", text: "Hi, I saw your job posting.", time: "Mon" },
                { id: 2, sender: "them", text: "Is the position still open?", time: "Mon" }
            ]
        }
    ]);

    const selectedConversation = conversations.find(c => c.id === selectedConversationId);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageInput.trim() || !selectedConversationId) return;

        const newMessage = {
            id: Date.now(),
            sender: "me",
            text: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setConversations(conversations.map(c => {
            if (c.id === selectedConversationId) {
                return {
                    ...c,
                    messages: [...c.messages, newMessage],
                    lastMessage: messageInput,
                    time: "Just now"
                };
            }
            return c;
        }));

        setMessageInput("");
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm mx-6 mb-6">
            {/* Sidebar - Conversation List */}
            <div className={`${mobileView === 'list' ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-80 border-r border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50`}>
                <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full h-10 pl-9 pr-4 rounded-lg border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map((conv) => (
                        <div
                            key={conv.id}
                            onClick={() => {
                                setSelectedConversationId(conv.id);
                                setMobileView('chat');
                            }}
                            className={`p-4 flex gap-3 cursor-pointer transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${selectedConversationId === conv.id ? "bg-white dark:bg-slate-800 shadow-sm border-l-4 border-indigo-500" : "border-l-4 border-transparent"
                                }`}
                        >
                            <div className="relative">
                                <img src={conv.avatar} alt={conv.candidate} className="h-12 w-12 rounded-full object-cover" />
                                {conv.status === "online" && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></span>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-semibold text-slate-900 dark:text-white truncate">{conv.candidate}</h4>
                                    <span className="text-xs text-slate-500 whitespace-nowrap">{conv.time}</span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{conv.lastMessage}</p>
                            </div>
                            {conv.unread > 0 && (
                                <div className="flex flex-col justify-center">
                                    <span className="h-5 w-5 flex items-center justify-center rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                                        {conv.unread}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`${mobileView === 'chat' ? 'flex' : 'hidden'} md:flex flex-col flex-1 bg-white dark:bg-slate-950`}>
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <button
                                    className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full"
                                    onClick={() => setMobileView('list')}
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <img src={selectedConversation.avatar} alt={selectedConversation.candidate} className="h-10 w-10 rounded-full" />
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">{selectedConversation.candidate}</h3>
                                    <p className="text-xs text-slate-500">{selectedConversation.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-full transition-colors">
                                    <Phone className="h-5 w-5" />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-full transition-colors">
                                    <Video className="h-5 w-5" />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                    <MoreVertical className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-900/50">
                            {selectedConversation.messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${msg.sender === "me"
                                            ? "bg-indigo-600 text-white rounded-br-none"
                                            : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-slate-700"
                                        }`}>
                                        <p className="text-sm leading-relaxed">{msg.text}</p>
                                        <p className={`text-[10px] mt-1 text-right ${msg.sender === "me" ? "text-indigo-200" : "text-slate-400"}`}>
                                            {msg.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                                <button type="button" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                    <Paperclip className="h-5 w-5" />
                                </button>
                                <button type="button" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                    <ImageIcon className="h-5 w-5" />
                                </button>
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        placeholder="Type a message..."
                                        className="w-full h-10 pl-4 pr-10 rounded-full border border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                    />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600">
                                        <Smile className="h-5 w-5" />
                                    </button>
                                </div>
                                <Button type="submit" className="rounded-full h-10 w-10 p-0 flex items-center justify-center">
                                    <Send className="h-4 w-4 ml-0.5" />
                                </Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                            <Send className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                        </div>
                        <p className="text-lg font-medium text-slate-600 dark:text-slate-300">Select a conversation</p>
                        <p className="text-sm">Choose a chat from the sidebar to start messaging</p>
                    </div>
                )}
            </div>
        </div>
    );
}
