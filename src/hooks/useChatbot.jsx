import { useState, useRef, useEffect } from 'react';
import { callChatbotAPI } from '../api';

export const useChatbot = () => {
  const [activeBot, setActiveBot] = useState('A');
  const [chatsA, setChatsA] = useState([]);
  const [chatsB, setChatsB] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const messagesEndRef = useRef(null);

  const isDark = theme === 'dark';
  const currentChats = activeBot === 'A' ? chatsA : chatsB;
  const setCurrentChats = activeBot === 'A' ? setChatsA : setChatsB;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChats]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setCurrentChats(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await callChatbotAPI(input, activeBot);
    
    const botMessage = { role: 'assistant', content: aiResponse };
    setCurrentChats(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return {
    activeBot,
    setActiveBot,
    currentChats,
    input,
    setInput,
    isLoading,
    theme,
    isDark,
    messagesEndRef,
    handleSend,
    handleKeyPress,
    toggleTheme,
  };
};