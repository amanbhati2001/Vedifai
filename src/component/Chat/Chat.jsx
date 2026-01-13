import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  Search, 
  Send, 
  Paperclip, 
  Image as ImageIcon, 
  X, 
  Download,
  Video,
  FileText,
  Mic,
  Smile,
  MoreVertical,
  Phone,
  VideoIcon,
  Info,
  Check,
  CheckCheck,
  Clock,
  Camera,
  User
} from 'lucide-react';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('Student');
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState({});
  const [isRecording, setIsRecording] = useState(false);
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Generate more realistic data with proper timestamps
  const generateContacts = () => {
    const now = new Date();
    return {
      Student: [
        { 
          id: 1, 
          name: 'Ethan Harper', 
          role: 'Computer Science', 
          avatar: '👨‍🎓', 
          lastMessage: 'Thanks for the help with the assignment!', 
          timestamp: new Date(now - 5 * 60 * 1000), // 5 minutes ago
          online: true, 
          unread: 2,
          lastSeen: new Date(now - 2 * 60 * 1000)
        },
        { 
          id: 2, 
          name: 'Sarah Johnson', 
          role: 'Mathematics', 
          avatar: '👩‍🎓', 
          lastMessage: 'When is the project deadline?', 
          timestamp: new Date(now - 25 * 60 * 1000), // 25 minutes ago
          online: false, 
          unread: 0,
          lastSeen: new Date(now - 3 * 60 * 60 * 1000) // 3 hours ago
        },
        { 
          id: 3, 
          name: 'Michael Brown', 
          role: 'Physics', 
          avatar: '👨‍🎓', 
          lastMessage: 'Got the notes, thanks! 📚', 
          timestamp: new Date(now - 1 * 60 * 60 * 1000), // 1 hour ago
          online: true, 
          unread: 1,
          lastSeen: new Date(now - 1 * 60 * 1000)
        },
        { 
          id: 4, 
          name: 'Emma Davis', 
          role: 'Chemistry', 
          avatar: '👩‍🎓', 
          lastMessage: 'See you in class tomorrow', 
          timestamp: new Date(now - 4 * 60 * 60 * 1000), // 4 hours ago
          online: false, 
          unread: 0,
          lastSeen: new Date(now - 6 * 60 * 60 * 1000) // 6 hours ago
        },
      ],
      Teacher: [
        { 
          id: 5, 
          name: 'Dr. Olivia Bennett', 
          role: 'Data Structures', 
          avatar: '👩‍🏫', 
          lastMessage: 'Please check the assignment guidelines...', 
          timestamp: new Date(now - 15 * 60 * 1000), // 15 minutes ago
          online: true, 
          unread: 0,
          lastSeen: new Date(now - 1 * 60 * 1000)
        },
        { 
          id: 6, 
          name: 'Prof. Anjali Sharma', 
          role: 'Algorithms', 
          avatar: '👩‍🏫', 
          lastMessage: 'Hi there! How can I help you today?', 
          timestamp: new Date(now - 2 * 60 * 1000), // 2 minutes ago
          online: true, 
          unread: 3,
          lastSeen: new Date(now - 30 * 1000) // 30 seconds ago
        },
        { 
          id: 7, 
          name: 'Dr. Rohan Verma', 
          role: 'Database Systems', 
          avatar: '👨‍🏫', 
          lastMessage: 'See you in the lab tomorrow!', 
          timestamp: new Date(now - 45 * 60 * 1000), // 45 minutes ago
          online: true, 
          unread: 0,
          lastSeen: new Date(now - 5 * 60 * 1000)
        },
        { 
          id: 8, 
          name: 'Prof. Priya Kapoor', 
          role: 'Web Development', 
          avatar: '👩‍🏫', 
          lastMessage: "I'll be there in 10 minutes", 
          timestamp: new Date(now - 3 * 60 * 60 * 1000), // 3 hours ago
          online: false, 
          unread: 0,
          lastSeen: new Date(now - 4 * 60 * 60 * 1000)
        },
      ],
      Community: [
        { 
          id: 9, 
          name: 'CS Study Group', 
          role: '12 participants', 
          avatar: '📚', 
          lastMessage: 'Alex: Meeting at 5 PM today in library', 
          timestamp: new Date(now - 10 * 60 * 1000), // 10 minutes ago
          online: true, 
          unread: 5,
          lastSeen: null
        },
        { 
          id: 10, 
          name: 'Project Team Alpha', 
          role: '6 participants', 
          avatar: '💼', 
          lastMessage: 'Sarah: Draft is ready for review ✅', 
          timestamp: new Date(now - 30 * 60 * 1000), // 30 minutes ago
          online: true, 
          unread: 0,
          lastSeen: null
        },
        { 
          id: 11, 
          name: 'Class of 2024', 
          role: '45 participants', 
          avatar: '🎓', 
          lastMessage: 'Admin: Welcome to new students! 🎉', 
          timestamp: new Date(now - 2 * 60 * 60 * 1000), // 2 hours ago
          online: false, 
          unread: 0,
          lastSeen: null
        },
      ]
    };
  };

  const contacts = generateContacts();

  // Emojis for picker
  const emojis = ['😀', '😂', '😍', '🤔', '👍', '❤️', '🎉', '🔥', '🙏', '💯', '👋', '😊', '🤩', '😎', '🥳', '📚', '💻', '🎓', '✏️', '✅'];

  // Format time like WhatsApp
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
    const diffInHours = Math.floor((now - messageTime) / (1000 * 60 * 60));
    const diffInDays = Math.floor((now - messageTime) / (1000 * 60 * 60 * 24));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return messageTime.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: diffInDays > 365 ? 'numeric' : undefined
    });
  };

  // Format time for message bubbles
  const formatMessageTime = (timestamp) => {
    const messageTime = new Date(timestamp);
    return messageTime.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    }).toLowerCase();
  };

  // Get last seen text
  const getLastSeenText = (contact) => {
    if (contact.online) return 'online';
    if (!contact.lastSeen) return '';
    return `last seen ${formatTime(contact.lastSeen)}`;
  };

  useEffect(() => {
    // Initialize with some messages
    const now = new Date();
    setMessages({
      6: [
        { 
          id: 1, 
          sender: 'Prof. Anjali Sharma', 
          text: 'Hi there! How can I help you today?', 
          timestamp: new Date(now - 15 * 60 * 1000), 
          isMe: false,
          type: 'text',
          status: 'delivered'
        },
        { 
          id: 2, 
          sender: 'You', 
          text: 'Hello Professor, I have a question about the upcoming assignment.', 
          timestamp: new Date(now - 14 * 60 * 1000), 
          isMe: true,
          type: 'text',
          status: 'read'
        },
        { 
          id: 3, 
          sender: 'Prof. Anjali Sharma', 
          text: 'Of course! What would you like to know? Feel free to ask any questions about the requirements.', 
          timestamp: new Date(now - 13 * 60 * 1000), 
          isMe: false,
          type: 'text',
          status: 'delivered'
        },
        { 
          id: 4, 
          sender: 'You', 
          text: 'Could you please clarify the requirements for the final project? I want to make sure I understand the scope correctly.', 
          timestamp: new Date(now - 12 * 60 * 1000), 
          isMe: true,
          type: 'text',
          status: 'read'
        },
        { 
          id: 5, 
          sender: 'Prof. Anjali Sharma', 
          text: `The project should demonstrate all the concepts we've covered this semester. Focus on:
• Clean code architecture
• Proper documentation
• Comprehensive testing
• User-friendly interface

Let me know if you need more specific guidance! 📝`, 
          timestamp: new Date(now - 10 * 60 * 1000), 
          isMe: false,
          type: 'text',
          status: 'delivered'
        },
        { 
          id: 6, 
          sender: 'You', 
          text: 'Thank you! That clarifies everything. I\'ll start working on it this weekend.', 
          timestamp: new Date(now - 5 * 60 * 1000), 
          isMe: true,
          type: 'text',
          status: 'read'
        },
        { 
          id: 7, 
          sender: 'Prof. Anjali Sharma', 
          text: 'Great! Looking forward to seeing your work. Remember the deadline is next Friday. 🗓️', 
          timestamp: new Date(now - 3 * 60 * 1000), 
          isMe: false,
          type: 'text',
          status: 'read'
        },
      ]
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredContacts = contacts[activeTab].filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      const newMessage = {
        id: Date.now(),
        sender: 'You',
        text: messageInput,
        timestamp: new Date(),
        isMe: true,
        type: 'text',
        status: 'sent' // Will be updated to delivered/read later
      };

      setMessages(prev => ({
        ...prev,
        [selectedChat.id]: [...(prev[selectedChat.id] || []), newMessage]
      }));

      setMessageInput('');
      setEmojiPickerOpen(false);

      // Simulate message status updates
      setTimeout(() => {
        setMessages(prev => ({
          ...prev,
          [selectedChat.id]: prev[selectedChat.id].map(msg => 
            msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
          )
        }));
      }, 1000);

      setTimeout(() => {
        setMessages(prev => ({
          ...prev,
          [selectedChat.id]: prev[selectedChat.id].map(msg => 
            msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
          )
        }));
      }, 3000);
    }
  };

  const handleFileUpload = (event, type) => {
    const file = event.target.files[0];
    if (!file || !selectedChat) return;

    const fileMessage = {
      id: Date.now(),
      sender: 'You',
      file: {
        name: file.name,
        type: type,
        size: file.size,
        url: URL.createObjectURL(file)
      },
      timestamp: new Date(),
      isMe: true,
      type: 'file',
      status: 'sent'
    };

    setMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), fileMessage]
    }));

    event.target.value = '';

    // Simulate status updates for file messages too
    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selectedChat.id]: prev[selectedChat.id].map(msg => 
          msg.id === fileMessage.id ? { ...msg, status: 'delivered' } : msg
        )
      }));
    }, 1000);

    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selectedChat.id]: prev[selectedChat.id].map(msg => 
          msg.id === fileMessage.id ? { ...msg, status: 'read' } : msg
        )
      }));
    }, 3000);
  };

  const handleVoiceMessage = () => {
    setIsRecording(!isRecording);
    // Voice recording implementation would go here
  };

  const addEmoji = (emoji) => {
    setMessageInput(prev => prev + emoji);
  };

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'image': return <ImageIcon className="w-5 h-5" />;
      case 'video': return <Video className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent': return <Check className="w-4 h-4" />;
      case 'delivered': return <CheckCheck className="w-4 h-4" />;
      case 'read': return <CheckCheck className="w-4 h-4 text-green-500" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  // Group messages by date like WhatsApp
  const groupMessagesByDate = (messages) => {
    if (!messages) return {};
    
    const groups = {};
    messages.forEach(message => {
      const date = new Date(message.timestamp).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    
    return groups;
  };

  const formatGroupDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-2 md:p-4 lg:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <User className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${isOnline ? 'bg-green-400' : 'bg-gray-400'}`} />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold">Chats</h1>
                <p className="text-green-100 text-sm">{isOnline ? 'Online' : 'Offline'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Camera className="w-6 h-6 cursor-pointer hover:text-green-200 transition-colors" />
              <MoreVertical className="w-6 h-6 cursor-pointer hover:text-green-200 transition-colors" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 bg-white">
          <div className="flex gap-1 p-3 lg:p-4 overflow-x-auto">
            {['Student', 'Teacher', 'Community'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedChat(null);
                }}
                className={`flex-shrink-0 relative px-4 lg:px-6 py-2 lg:py-3 font-semibold rounded-lg transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab
                    ? 'text-green-700 bg-green-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-600 rounded-t-full transition-all duration-300" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-5 h-[calc(100vh-200px)] lg:h-[600px]">
          {/* Contacts List */}
          <div className={`md:col-span-2 border-r border-gray-200 overflow-hidden flex flex-col ${selectedChat && 'hidden md:flex'}`}>
            <div className="p-3 lg:p-4 bg-gray-50 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 lg:w-5 lg:h-5" />
                <input
                  type="text"
                  placeholder="Search or start new chat"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 lg:py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200 text-sm lg:text-base"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredContacts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
                  <Search className="w-12 h-12 mb-4 text-gray-300" />
                  <p className="text-center">No conversations found</p>
                  <p className="text-sm text-center mt-1">Try adjusting your search terms</p>
                </div>
              ) : (
                filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedChat(contact)}
                    className={`p-3 lg:p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                      selectedChat?.id === contact.id ? 'bg-green-50 border-l-4 border-l-green-600' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-xl shadow-md">
                          {contact.avatar}
                        </div>
                        {contact.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-semibold text-gray-900 truncate">{contact.name}</h3>
                          <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                            {formatTime(contact.timestamp)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-600 truncate flex-1 mr-2">{contact.lastMessage}</p>
                          {contact.unread > 0 && (
                            <span className="bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                              {contact.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{contact.role}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className={`md:col-span-3 flex flex-col ${!selectedChat && 'hidden md:flex'}`}>
            {selectedChat ? (
              <>
                {/* Chat Header */}
                <div className="p-3 lg:p-4 border-b border-gray-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedChat(null)}
                        className="md:hidden text-gray-600 hover:text-gray-900 p-1"
                      >
                        ←
                      </button>
                      <div className="relative">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-xl lg:text-2xl shadow-md">
                          {selectedChat.avatar}
                        </div>
                        {selectedChat.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h2 className="font-bold text-gray-900 text-base lg:text-lg">{selectedChat.name}</h2>
                        <p className="text-xs lg:text-sm text-gray-500">
                          {getLastSeenText(selectedChat)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors">
                        <Phone className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors">
                        <VideoIcon className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors">
                        <Info className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-3 lg:p-4 bg-gray-50 bg-chat-background">
                  {messages[selectedChat.id]?.length > 0 ? (
                    <div className="space-y-2">
                      {Object.entries(groupMessagesByDate(messages[selectedChat.id])).map(([date, dateMessages]) => (
                        <div key={date}>
                          {/* Date separator */}
                          <div className="flex justify-center my-4">
                            <div className="bg-gray-300 text-gray-600 text-xs px-3 py-1 rounded-full">
                              {formatGroupDate(date)}
                            </div>
                          </div>
                          
                          {/* Messages for this date */}
                          {dateMessages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.isMe ? 'justify-end' : 'justify-start'} mb-1 animate-[slideIn_0.3s_ease-out]`}
                            >
                              {message.type === 'text' ? (
                                <div
                                  className={`max-w-[85%] lg:max-w-[70%] rounded-2xl px-3 lg:px-4 py-2 shadow-sm ${
                                    message.isMe
                                      ? 'bg-green-500 text-white rounded-br-sm'
                                      : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'
                                  }`}
                                >
                                  <p className="text-sm leading-relaxed break-words">{message.text}</p>
                                  <div className={`flex items-center gap-1 mt-1 justify-end ${message.isMe ? 'text-green-100' : 'text-gray-500'}`}>
                                    <span className="text-xs">{formatMessageTime(message.timestamp)}</span>
                                    {message.isMe && (
                                      <span className="ml-1">
                                        {getStatusIcon(message.status)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ) : (
                                <div
                                  className={`max-w-[85%] lg:max-w-[70%] rounded-2xl px-3 lg:px-4 py-2 shadow-sm bg-white border border-gray-200 ${
                                    message.isMe ? 'rounded-br-sm' : 'rounded-bl-sm'
                                  }`}
                                >
                                  <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                                    <div className="text-green-600">
                                      {getFileIcon(message.file.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-medium text-sm text-gray-900 truncate">
                                        {message.file.name}
                                      </p>
                                      <p className="text-xs text-gray-500">
                                        {formatFileSize(message.file.size)}
                                      </p>
                                    </div>
                                    <a
                                      href={message.file.url}
                                      download={message.file.name}
                                      className="p-2 text-gray-500 hover:text-green-600 transition-colors"
                                    >
                                      <Download className="w-4 h-4" />
                                    </a>
                                  </div>
                                  <div className={`flex items-center gap-1 mt-2 justify-end ${message.isMe ? 'text-green-100' : 'text-gray-500'}`}>
                                    <span className="text-xs">{formatMessageTime(message.timestamp)}</span>
                                    {message.isMe && (
                                      <span className="ml-1">
                                        {getStatusIcon(message.status)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      <div className="text-center">
                        <MessageCircle className="w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-3 lg:mb-4 text-gray-300" />
                        <p className="text-sm lg:text-base">Start a conversation with {selectedChat.name}</p>
                        <p className="text-xs lg:text-sm text-gray-400 mt-1">
                          {selectedChat.online ? 'Online • ' : ''}{getLastSeenText(selectedChat)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="p-3 lg:p-4 border-t border-gray-200 bg-white">
                  {/* Emoji Picker */}
                  {emojiPickerOpen && (
                    <div className="mb-3 p-3 bg-white border border-gray-200 rounded-lg shadow-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Emojis</span>
                        <button
                          onClick={() => setEmojiPickerOpen(false)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-8 gap-1">
                        {emojis.map((emoji, index) => (
                          <button
                            key={index}
                            onClick={() => addEmoji(emoji)}
                            className="text-xl hover:bg-gray-100 rounded-lg p-2 transition-colors"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {/* Attachment Buttons */}
                    <div className="flex gap-1">
                      <button
                        onClick={() => setEmojiPickerOpen(!emojiPickerOpen)}
                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors"
                        title="Add emoji"
                      >
                        <Smile className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => imageInputRef.current?.click()}
                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors"
                        title="Send image"
                      >
                        <ImageIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-gray-100 rounded-full transition-colors"
                        title="Send file"
                      >
                        <Paperclip className="w-5 h-5" />
                      </button>
                    </div>

                    <input
                      type="text"
                      placeholder="Type a message"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200 text-sm lg:text-base"
                    />

                    <div className="flex gap-1">
                      <button
                        onClick={handleVoiceMessage}
                        className={`p-3 rounded-full transition-colors ${
                          isRecording 
                            ? 'bg-red-100 text-red-600 animate-pulse' 
                            : 'text-gray-500 hover:text-green-600 hover:bg-gray-100'
                        }`}
                        title="Voice message"
                      >
                        <Mic className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleSendMessage}
                        disabled={!messageInput.trim()}
                        className="p-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Hidden file inputs */}
                  <input
                    type="file"
                    ref={imageInputRef}
                    onChange={(e) => handleFileUpload(e, 'image')}
                    accept="image/*"
                    className="hidden"
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => handleFileUpload(e, 'file')}
                    className="hidden"
                  />
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-50 bg-chat-background">
                <div className="text-center p-8 max-w-md">
                  <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-3">WhatsApp Style Chat</h3>
                  <p className="text-gray-500 mb-6">
                    Send and receive messages without keeping your phone online. Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
                  </p>
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-sm font-medium text-gray-700">Share Images</p>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <FileText className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-sm font-medium text-gray-700">Send Files</p>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <VideoIcon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-sm font-medium text-gray-700">Video Call</p>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                      <Phone className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-sm font-medium text-gray-700">Voice Call</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .bg-chat-background {
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23f0f0f0' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
        
        /* Custom scrollbar */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
      `}</style>
    </div>
  );
};

export default Communication;
