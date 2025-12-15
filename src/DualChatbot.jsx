import React from 'react';
import { Send, Bot, User, Loader2, Sun, Moon } from 'lucide-react';
import { useChatbot } from './hooks/useChatbot';
import './styles.css';

export default function DualChatbot() {
  const {
    activeBot,
    setActiveBot,
    currentChats,
    input,
    setInput,
    isLoading,
    isDark,
    messagesEndRef,
    handleSend,
    handleKeyPress,
    toggleTheme,
  } = useChatbot();

  return (
    <div className={`flex flex-col h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
      {/* Header */}
      <div className={`p-4 shadow-sm transition-colors duration-300 ${isDark ? 'bg-gray-800' : 'bg-white'
        }`}>
        <div className="max-w-full px-6 mx-auto flex items-center justify-between">
          <h1 className={`text-2xl font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-800'
            }`}>
            Chatbot Comparator
          </h1>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${isDark
                  ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Bot Toggle Switch */}
            <div className={`flex items-center gap-2 rounded-full p-1 transition-colors duration-300 ${isDark ? 'bg-gray-700' : 'bg-gray-100'
              }`}>
              <button
                onClick={() => setActiveBot('A')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeBot === 'A'
                    ? isDark
                      ? 'bg-emerald-600 text-white shadow-md transform scale-105'
                      : 'bg-emerald-500 text-white shadow-md transform scale-105'
                    : isDark
                      ? 'text-gray-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
              >
                Base Agent
              </button>
              <button
                onClick={() => setActiveBot('B')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeBot === 'B'
                    ? isDark
                      ? 'bg-amber-600 text-white shadow-md transform scale-105'
                      : 'bg-amber-500 text-white shadow-md transform scale-105'
                    : isDark
                      ? 'text-gray-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
              >
                Modified Agent
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-full px-6 mx-auto space-y-4">
          {currentChats.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <Bot className={`w-16 h-16 mx-auto mb-4 transition-colors duration-300 ${activeBot === 'A'
                  ? isDark ? 'text-emerald-400' : 'text-emerald-500'
                  : isDark ? 'text-amber-400' : 'text-amber-500'
                }`} />
              <h2 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${isDark ? 'text-gray-200' : 'text-gray-700'
                }`}>
                Chat with {activeBot === 'A' ? 'Base Agent' : 'Modified Agent'}
              </h2>
              <p className={`transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                {activeBot === 'A'
                  ? 'I provide concise and helpful answers!'
                  : 'I love giving detailed and creative responses!'}
              </p>
            </div>
          ) : (
            currentChats.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 animate-slide-in ${msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
              >
                {msg.role === 'assistant' && (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110 ${activeBot === 'A'
                      ? isDark ? 'bg-emerald-600' : 'bg-emerald-500'
                      : isDark ? 'bg-amber-600' : 'bg-amber-500'
                    }`}>
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl px-4 py-3 transition-all duration-300 hover:shadow-lg ${msg.role === 'user'
                      ? isDark
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-white'
                      : activeBot === 'A'
                        ? isDark
                          ? 'bg-gray-800 text-gray-100'
                          : 'bg-emerald-50 text-gray-800'
                        : isDark
                          ? 'bg-gray-800 text-gray-100'
                          : 'bg-amber-50 text-gray-800'
                    }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>

                {msg.role === 'user' && (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110 ${isDark ? 'bg-blue-600' : 'bg-gray-800'
                    }`}>
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex gap-3 justify-start animate-pulse">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${activeBot === 'A'
                  ? isDark ? 'bg-emerald-600' : 'bg-emerald-500'
                  : isDark ? 'bg-amber-600' : 'bg-amber-500'
                }`}>
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className={`rounded-2xl px-4 py-3 ${activeBot === 'A'
                  ? isDark
                    ? 'bg-gray-800'
                    : 'bg-emerald-50'
                  : isDark
                    ? 'bg-gray-800'
                    : 'bg-amber-50'
                }`}>
                <Loader2 className={`w-5 h-5 animate-spin ${isDark ? 'text-gray-400' : 'text-gray-600'
                  }`} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className={`p-4 transition-colors duration-300 ${isDark ? 'bg-gray-800' : 'bg-white'
        }`}>
        <div className="max-w-full px-6 mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Message ${activeBot === 'A' ? 'Base Agent' : 'Modified Agent'}...`}
            className={`flex-1 px-4 py-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 ${activeBot === 'A'
                ? 'focus:ring-emerald-500'
                : 'focus:ring-amber-500'
              } ${isDark
                ? 'bg-gray-700 text-white placeholder-gray-400'
                : 'bg-gray-100 text-gray-900 placeholder-gray-500'
              }`}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`px-6 py-3 rounded-full font-medium text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 ${activeBot === 'A'
                ? isDark
                  ? 'bg-emerald-600 hover:bg-emerald-700 shadow-lg hover:shadow-xl'
                  : 'bg-emerald-500 hover:bg-emerald-600 shadow-lg hover:shadow-xl'
                : isDark
                  ? 'bg-amber-600 hover:bg-amber-700 shadow-lg hover:shadow-xl'
                  : 'bg-amber-500 hover:bg-amber-600 shadow-lg hover:shadow-xl'
              }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}