import React, { useState, useEffect, useRef } from 'react';
import { getMessages, sendMessage } from '../services/api';
import { Send, MessageSquare, AlertCircle } from 'lucide-react';
import './Inbox.css';

function Inbox() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('airbnb_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [chats, setChats] = useState([]);
  const [activeChatEmail, setActiveChatEmail] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);
  const wsRef = useRef(null);

  // Fetch messages from database on mount or when user changes
  useEffect(() => {
    if (!currentUser) {
      setIsLoading(false);
      return;
    }

    const fetchAllMessages = async () => {
      try {
        setIsLoading(true);
        const data = await getMessages(currentUser.email);
        
        // Group messages into chats by unique contact email
        const chatMap = {};
        data.forEach(msg => {
          const contactEmail = msg.senderEmail === currentUser.email ? msg.receiverEmail : msg.senderEmail;
          const contactName = msg.senderEmail === currentUser.email ? (msg.receiverEmail.split('@')[0]) : msg.senderName;
          const contactAvatar = msg.senderEmail === currentUser.email 
            ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80' 
            : msg.senderAvatar;

          if (!chatMap[contactEmail]) {
            chatMap[contactEmail] = {
              email: contactEmail,
              name: contactName.charAt(0).toUpperCase() + contactName.slice(1),
              avatar: contactAvatar,
              lastMessage: msg.messageText,
              timestamp: msg.timestamp,
              allMessages: []
            };
          }
          chatMap[contactEmail].allMessages.push(msg);
          chatMap[contactEmail].lastMessage = msg.messageText;
          chatMap[contactEmail].timestamp = msg.timestamp;
        });

        const sortedChats = Object.values(chatMap).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setChats(sortedChats);
        
        // Default to the first chat if available
        if (sortedChats.length > 0 && !activeChatEmail) {
          setActiveChatEmail(sortedChats[0].email);
          setMessages(sortedChats[0].allMessages);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching messages:', err);
        setError('Could not load your messages. Ensure your backend is running.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllMessages();
  }, [currentUser]);

  // Connect to WebSocket for real-time messages
  useEffect(() => {
    if (!currentUser) return;

    const connectWebSocket = () => {
      const ws = new WebSocket('ws://localhost:8000/ws');
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'NEW_MESSAGE') {
            const newMsg = data.message;
            
            // Check if message belongs to current user (either sender or receiver)
            if (newMsg.senderEmail === currentUser.email || newMsg.receiverEmail === currentUser.email) {
              // Update messages list if active chat is with the other party
              const chatPartner = newMsg.senderEmail === currentUser.email ? newMsg.receiverEmail : newMsg.senderEmail;
              
              setChats(prevChats => {
                const partnerEmail = chatPartner;
                const existingChat = prevChats.find(c => c.email === partnerEmail);
                
                let updatedChats = [...prevChats];
                if (existingChat) {
                  existingChat.allMessages.push(newMsg);
                  existingChat.lastMessage = newMsg.messageText;
                  existingChat.timestamp = newMsg.timestamp;
                } else {
                  // Create a new chat conversation
                  const partnerName = newMsg.senderEmail === currentUser.email ? partnerEmail.split('@')[0] : newMsg.senderName;
                  const partnerAvatar = newMsg.senderEmail === currentUser.email 
                    ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80' 
                    : newMsg.senderAvatar;
                  
                  updatedChats.push({
                    email: partnerEmail,
                    name: partnerName.charAt(0).toUpperCase() + partnerName.slice(1),
                    avatar: partnerAvatar,
                    lastMessage: newMsg.messageText,
                    timestamp: newMsg.timestamp,
                    allMessages: [newMsg]
                  });
                }
                
                return updatedChats.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
              });

              if (activeChatEmail === chatPartner) {
                setMessages(prev => [...prev, newMsg]);
              }
            }
          }
        } catch (e) {
          console.error('Error parsing WebSocket message:', e);
        }
      };

      ws.onclose = () => {
        console.log('WebSocket closed. Reconnecting in 3s...');
        setTimeout(connectWebSocket, 3000);
      };
    };

    connectWebSocket();

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [currentUser, activeChatEmail]);

  // Sync active messages when active chat email changes
  useEffect(() => {
    const activeChat = chats.find(c => c.email === activeChatEmail);
    if (activeChat) {
      setMessages(activeChat.allMessages);
    }
  }, [activeChatEmail, chats]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChatEmail || !currentUser) return;

    const payload = {
      senderEmail: currentUser.email,
      receiverEmail: activeChatEmail,
      messageText: inputText,
      timestamp: new Date().toISOString(),
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80'
    };

    try {
      await sendMessage(payload);
      setInputText('');
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  if (!currentUser) {
    return (
      <div className="inbox-login-placeholder">
        <MessageSquare size={64} className="placeholder-icon" />
        <h2>Log in to view messages</h2>
        <p>Once you log in, you can chat with hosts, organize details, and manage your experiences.</p>
      </div>
    );
  }

  return (
    <div className="inbox-page-container">
      <div className="inbox-sidebar">
        <div className="inbox-sidebar-header">
          <h2>Inbox</h2>
        </div>
        
        {isLoading && chats.length === 0 ? (
          <div className="sidebar-loading">Loading conversations...</div>
        ) : chats.length === 0 ? (
          <div className="sidebar-empty">
            <MessageSquare size={36} style={{ opacity: 0.5, marginBottom: '10px' }} />
            <p>No messages yet</p>
          </div>
        ) : (
          <div className="chats-list">
            {chats.map(chat => (
              <button
                key={chat.email}
                className={`chat-item-btn ${activeChatEmail === chat.email ? 'active' : ''}`}
                onClick={() => setActiveChatEmail(chat.email)}
              >
                <div className="chat-avatar-wrapper">
                  <img src={chat.avatar} alt={chat.name} />
                </div>
                <div className="chat-summary-details">
                  <div className="chat-name-row">
                    <span className="chat-name">{chat.name}</span>
                    <span className="chat-time">{formatTime(chat.timestamp)}</span>
                  </div>
                  <p className="chat-last-message">{chat.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="inbox-chat-pane">
        {activeChatEmail ? (
          <>
            <div className="chat-header">
              <div className="chat-header-avatar">
                <img src={chats.find(c => c.email === activeChatEmail)?.avatar} alt="Avatar" />
              </div>
              <div className="chat-header-info">
                <h3>{chats.find(c => c.email === activeChatEmail)?.name}</h3>
                <span>Host / Contact</span>
              </div>
            </div>

            <div className="chat-messages-container">
              {messages.map((msg, index) => {
                const isMe = msg.senderEmail === currentUser.email;
                return (
                  <div key={msg.id || index} className={`message-bubble-wrapper ${isMe ? 'me' : 'them'}`}>
                    {!isMe && (
                      <div className="message-avatar">
                        <img src={msg.senderAvatar} alt="avatar" />
                      </div>
                    )}
                    <div className="message-content-box">
                      <p className="message-text">{msg.messageText}</p>
                      <span className="message-time">{formatTime(msg.timestamp)}</span>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            <form className="chat-input-form" onSubmit={handleSend}>
              <input
                type="text"
                placeholder="Type a message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button type="submit" className="chat-send-btn" disabled={!inputText.trim()}>
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          <div className="chat-pane-empty">
            <MessageSquare size={48} style={{ opacity: 0.3, marginBottom: '15px' }} />
            <h3>Select a conversation</h3>
            <p>Choose a contact from the left pane to view the chat history and send messages.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Inbox;
