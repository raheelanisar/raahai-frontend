"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { BsRobot } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Assalam o Alaikum! Main RaahAI hoon. Aapki kaise madad kar sakta hoon?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getAIReply = (userText) => {
    return `Aapne likha: "${userText}". Main abhi seekh raha hoon, jald hi behtar jawab dunga! 😊`;
  };

  const handleSend = () => {
    if (input.trim() === "") return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage = { sender: "ai", text: getAIReply(userMessage.text) };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 bg-gray-900/80 backdrop-blur-md flex items-center gap-3 shadow-md">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-xl">
          🤖
        </div>
        <div>
          <h1 className="text-lg font-bold">RaahAI Chat</h1>
          <p className="text-xs text-green-400">● Online</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-end gap-2 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "ai" && (
                <BsRobot className="text-2xl text-purple-400 mb-1" />
              )}

              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-lg ${
                  msg.sender === "user"
                    ? "bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-br-none"
                    : "bg-gray-800 text-gray-100 rounded-bl-none border border-gray-700"
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === "user" && (
                <FaUserCircle className="text-2xl text-blue-400 mb-1" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-end gap-2 justify-start"
          >
            <BsRobot className="text-2xl text-purple-400 mb-1" />
            <div className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-800 bg-gray-900/80 backdrop-blur-md flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Apna message likhein..."
          className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-full outline-none border border-gray-700 focus:border-blue-500 transition-colors"
        />
        <button
          onClick={handleSend}
          className="bg-gradient-to-tr from-blue-600 to-purple-600 hover:opacity-90 text-white w-12 h-12 rounded-full flex items-center justify-center transition-opacity"
        >
          <FiSend size={18} />
        </button>
      </div>
    </div>
  );
}