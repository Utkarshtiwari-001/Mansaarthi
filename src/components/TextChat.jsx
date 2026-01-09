import React, { useState, useRef, useEffect } from "react";
import { sendMessageToGroq } from "../api/groqService";

function TextChat() {
  const [userMessage, setUserMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      sender: "MannSaathi",
      message: "Hello! I'm MannSaathi. How are you feeling today?",
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!userMessage.trim()) return;

    const newChat = {
      sender: "You",
      message: userMessage,
      timestamp: new Date(),
    };
    setChatHistory([...chatHistory, newChat]);
    setUserMessage("");
    setLoading(true);

    try {
      const aiReply = await sendMessageToGroq(userMessage);
      setChatHistory((prev) => [
        ...prev,
        {
          sender: "MannSaathi",
          message: aiReply,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        {
          sender: "MannSaathi",
          message: "Sorry, I encountered an error. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-900/10 to-purple-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-purple-900/10 to-blue-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-full px-5 py-2.5 mb-6">
            <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-300">
              Confidential & Anonymous
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Text Chat Support
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Talk to MannSaathi AI about anything on your mind. All conversations
            are private and secure.
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-gray-700/30 rounded-3xl overflow-hidden shadow-2xl">
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/40 to-gray-900/40">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                    <span className="text-xl">💬</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-100">
                    MannSaathi AI
                  </h3>
                  <p className="text-sm text-gray-400">Always here to listen</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full text-sm text-blue-300">
                  <span className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Online
                  </span>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors duration-200">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {chatHistory.map((chat, index) => (
              <div
                key={index}
                className={`flex ${
                  chat.sender === "You" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] ${
                    chat.sender === "You" ? "ml-auto" : "mr-auto"
                  }`}
                >
                  {/* Sender Info */}
                  <div
                    className={`flex items-center gap-2 mb-2 ${
                      chat.sender === "You" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        chat.sender === "You"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600"
                          : "bg-gradient-to-r from-gray-700 to-gray-800"
                      }`}
                    >
                      <span className="text-sm">
                        {chat.sender === "You" ? "👤" : "🤖"}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-300">
                      {chat.sender}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatTime(chat.timestamp)}
                    </div>
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl p-4 ${
                      chat.sender === "You"
                        ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-br-none"
                        : "bg-gradient-to-r from-gray-800/40 to-gray-900/40 border border-gray-700/30 rounded-bl-none"
                    }`}
                  >
                    <p className="text-gray-100 leading-relaxed">
                      {chat.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[80%]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center">
                      <span className="text-sm">🤖</span>
                    </div>
                    <div className="text-sm font-medium text-gray-300">
                      MannSaathi
                    </div>
                  </div>
                  <div className="rounded-2xl p-4 bg-gradient-to-r from-gray-800/40 to-gray-900/40 border border-gray-700/30 rounded-bl-none">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></div>
                      <span className="ml-2 text-gray-400 text-sm">
                        Thinking...
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="px-6 py-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-800/40 to-gray-900/40">
            <form onSubmit={handleSend} className="flex gap-3">
              <div className="flex-grow relative">
                <input
                  className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="How are you feeling today?"
                  disabled={loading}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                  <button
                    type="button"
                    className="text-gray-500 hover:text-gray-300 transition-colors duration-200"
                    onClick={() => setUserMessage("")}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={!userMessage.trim() || loading}
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/40 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-3">
                  Send
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </span>
              </button>
            </form>

            {/* Quick Suggestions */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setUserMessage("I'm feeling anxious today")}
                className="px-3 py-2 text-sm bg-gray-800/30 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-full border border-gray-700/50 transition-all duration-200"
              >
                I'm feeling anxious
              </button>
              <button
                onClick={() => setUserMessage("Can you help me relax?")}
                className="px-3 py-2 text-sm bg-gray-800/30 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-full border border-gray-700/50 transition-all duration-200"
              >
                Help me relax
              </button>
              <button
                onClick={() => setUserMessage("I'm having trouble sleeping")}
                className="px-3 py-2 text-sm bg-gray-800/30 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-full border border-gray-700/50 transition-all duration-200"
              >
                Trouble sleeping
              </button>
              <button
                onClick={() => setUserMessage("Tell me something positive")}
                className="px-3 py-2 text-sm bg-gray-800/30 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-full border border-gray-700/50 transition-all duration-200"
              >
                Something positive
              </button>
            </div>
          </div>
        </div>

        {/* Chat Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-800/30 rounded-2xl p-6">
            <div className="text-3xl mb-4">🔒</div>
            <h4 className="font-bold text-gray-100 mb-2">100% Confidential</h4>
            <p className="text-gray-400 text-sm">
              Your conversations are encrypted and never stored
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-sm border border-green-800/30 rounded-2xl p-6">
            <div className="text-3xl mb-4">🤝</div>
            <h4 className="font-bold text-gray-100 mb-2">Non-judgmental</h4>
            <p className="text-gray-400 text-sm">
              Safe space to share anything without judgment
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border border-purple-800/30 rounded-2xl p-6">
            <div className="text-3xl mb-4">⏰</div>
            <h4 className="font-bold text-gray-100 mb-2">24/7 Available</h4>
            <p className="text-gray-400 text-sm">
              Always here whenever you need to talk
            </p>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            <span className="text-rose-400">⚠️ Important:</span> This is an AI
            assistant. For immediate crisis support, please contact emergency
            services or use our emergency support section.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TextChat;
// import React, { useState } from 'react';
// import { sendMessageToGroq } from '../api/groqService';

// function TextChat() {
//   const [userMessage, setUserMessage] = useState('');
//   const [chatHistory, setChatHistory] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const handleSend = async (e) => {
//     e.preventDefault();
//     if (!userMessage.trim()) return;

//     const newChat = { sender: 'You', message: userMessage };
//     setChatHistory([...chatHistory, newChat]);
//     setUserMessage('');
//     setLoading(true);

//     const aiReply = await sendMessageToGroq(userMessage);
//     setChatHistory((prev) => [...prev, { sender: 'MannSaathi', message: aiReply }]);
//     setLoading(false);
//   };

//   return (
//     <div className="container">
//       <h3 className="text-center mb-4">📝 MannSaathi Text Chat</h3>
//       <div className="mb-3 p-3 border rounded" style={{ height: '300px', overflowY: 'auto', background: '#f8f9fa' }}>
//         {chatHistory.map((chat, index) => (
//           <div key={index} className={`mb-2 ${chat.sender === 'You' ? 'text-end' : 'text-start'}`}>
//             <strong>{chat.sender}:</strong> {chat.message}
//           </div>
//         ))}
//         {loading && <div className="text-muted text-center">Typing...</div>}
//       </div>

//       <form onSubmit={handleSend} className="d-flex">
//         <input
//           className="form-control me-2"
//           value={userMessage}
//           onChange={(e) => setUserMessage(e.target.value)}
//           placeholder="Type your feelings..."
//         />
//         <button className="btn btn-primary" type="submit">Send</button>
//       </form>
//     </div>
//   );
// }

// export default TextChat;
