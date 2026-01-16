import React, { useState } from 'react';
import { MessageSquare, Plus, X, Send, ArrowLeft, Users, UserCircle } from 'lucide-react';

const ChatProfile = () => {
  const [currentView, setCurrentView] = useState('profiles'); // profiles, messages, admin
  const [selectedChat, setSelectedChat] = useState(null);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [activeTab, setActiveTab] = useState('students'); // students or admin
  const [newMessage, setNewMessage] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');

  const [chatProfiles] = useState([
    { id: 1, name: 'Emily Carter', message: 'Hi, how are you?', time: '10:30 AM', avatar: '👩‍🎓', unread: 2 },
    { id: 2, name: 'Liam Bennett', message: 'See you tomorrow!', time: 'Yesterday', avatar: '👨‍🎓', unread: 0 },
    { id: 3, name: 'Sophia Clark', message: 'Thanks for the help!', time: '2 days ago', avatar: '👩‍🎓', unread: 1 },
    { id: 4, name: 'Noah Davis', message: 'I\'ll be there soon.', time: '3 days ago', avatar: '👨‍🎓', unread: 0 }
  ]);

  const [conversations, setConversations] = useState({
    1: [
      { id: 1, sender: 'student', text: 'Hi', time: '10:25 AM' },
      { id: 2, sender: 'admin', text: 'Hello', time: '10:26 AM' },
      { id: 3, sender: 'student', text: 'I need help with the 10th grade class.', time: '10:28 AM' },
      { id: 4, sender: 'admin', text: 'Okay.', time: '10:29 AM' }
    ],
    2: [
      { id: 1, sender: 'student', text: 'Good morning!', time: '9:00 AM' },
      { id: 2, sender: 'admin', text: 'Good morning! How can I help?', time: '9:02 AM' }
    ],
    3: [
      { id: 1, sender: 'student', text: 'Thank you for yesterday', time: '11:00 AM' },
      { id: 2, sender: 'admin', text: 'You\'re welcome!', time: '11:05 AM' }
    ],
    4: [
      { id: 1, sender: 'student', text: 'Is the class today?', time: '8:00 AM' },
      { id: 2, sender: 'admin', text: 'Yes, at 2 PM', time: '8:15 AM' }
    ]
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;
    
    const newMsg = {
      id: Date.now(),
      sender: currentView === 'admin' ? 'admin' : 'student',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setConversations(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), newMsg]
    }));
    
    setNewMessage('');
  };

  const handleAddStudent = () => {
    if (!newStudentName.trim()) return;
    // Logic to add student would go here
    setNewStudentName('');
    setNewStudentEmail('');
    setShowAddStudent(false);
    alert('Student added successfully!');
  };

  const renderChatProfiles = () => (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold text-gray-800">Messages</h1>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Users className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <UserCircle className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full px-4 py-2 pl-10 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 flex gap-4">
        <button
          onClick={() => setActiveTab('students')}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'students' 
              ? 'bg-white text-green-600 shadow-md' 
              : 'text-white hover:bg-green-400'
          }`}
        >
          Students
        </button>
        <button
          onClick={() => setActiveTab('admin')}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'admin' 
              ? 'bg-white text-green-600 shadow-md' 
              : 'text-white hover:bg-green-400'
          }`}
        >
          Admin
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chatProfiles.map(profile => (
          <div
            key={profile.id}
            onClick={() => {
              setSelectedChat(profile);
              setCurrentView(activeTab === 'admin' ? 'admin' : 'messages');
            }}
            className="bg-white border-b border-gray-200 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-2xl flex-shrink-0">
                {profile.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-800 truncate">{profile.name}</h3>
                  <span className="text-xs text-gray-500 ml-2 flex-shrink-0">{profile.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{profile.message}</p>
              </div>
              {profile.unread > 0 && (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs text-white font-bold">{profile.unread}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowAddStudent(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 z-50"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );

  const renderMessages = () => (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 flex items-center gap-3 shadow-md">
        <button
          onClick={() => {
            setCurrentView('profiles');
            setSelectedChat(null);
          }}
          className="p-2 hover:bg-green-400 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl">
          {selectedChat?.avatar}
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-white">{selectedChat?.name}</h2>
          <p className="text-xs text-green-100">Online</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 pb-3 flex gap-4">
        <button className="px-4 py-1.5 bg-white text-green-600 rounded-lg text-sm font-medium shadow-sm">
          Students
        </button>
       <button className="px-4 py-1.5 bg-white text-green-600 rounded-lg text-sm font-medium shadow-sm">
  Relationship Manager
</button>

      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {conversations[selectedChat?.id]?.map((msg, idx) => (
          <div key={msg.id} className="space-y-1">
            {msg.sender === 'student' && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-lg flex-shrink-0">
                  {selectedChat?.avatar}
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Ms. Harper</p>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2 shadow-sm max-w-xs">
                    <p className="text-gray-800">{msg.text}</p>
                  </div>
                </div>
              </div>
            )}
            {msg.sender === 'admin' && (
              <div className="flex items-start gap-2 justify-end">
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Admin</p>
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl rounded-tr-sm px-4 py-2 shadow-sm max-w-xs">
                    <p className="text-white">{msg.text}</p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-lg flex-shrink-0">
                  👨‍💼
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleSendMessage}
            className="p-2 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full transition-all"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderAdminMessages = () => (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 flex items-center gap-3 shadow-md">
        <button
          onClick={() => {
            setCurrentView('profiles');
            setSelectedChat(null);
          }}
          className="p-2 hover:bg-green-400 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl">
          {selectedChat?.avatar}
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-white">{selectedChat?.name}</h2>
          <p className="text-xs text-green-100">Relationship Manager</p>

        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-4 pb-3 flex gap-4">
        <button className="px-4 py-1.5 text-white rounded-lg text-sm font-medium hover:bg-green-400 transition-colors">
          Students
        </button>
        <button className="px-4 py-1.5 bg-white text-green-600 rounded-lg text-sm font-medium shadow-sm">
          Admin
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {conversations[selectedChat?.id]?.map((msg) => (
          <div key={msg.id} className="space-y-1">
            {msg.sender === 'student' && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-lg flex-shrink-0">
                  {selectedChat?.avatar}
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Ms. Harper</p>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2 shadow-sm max-w-xs">
                    <p className="text-gray-800">{msg.text}</p>
                  </div>
                </div>
              </div>
            )}
            {msg.sender === 'admin' && (
              <div className="flex items-start gap-2 justify-end">
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Relationship Manager</p>
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl rounded-tr-sm px-4 py-2 shadow-sm max-w-xs">
                    <p className="text-white">{msg.text}</p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-lg flex-shrink-0">
                  👨‍💼
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleSendMessage}
            className="p-2 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full transition-all"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full h-screen overflow-hidden">
      {currentView === 'profiles' && renderChatProfiles()}
      {currentView === 'messages' && renderMessages()}
      {currentView === 'admin' && renderAdminMessages()}

      {/* Add Student Modal */}
      {showAddStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Add Student</h2>
              <button
                onClick={() => setShowAddStudent(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student Name
                </label>
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Enter student name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newStudentEmail}
                  onChange={(e) => setNewStudentEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class/Grade
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>Select grade</option>
                  <option>9th Grade</option>
                  <option>10th Grade</option>
                  <option>11th Grade</option>
                  <option>12th Grade</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddStudent(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddStudent}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-medium shadow-md hover:shadow-lg"
              >
                Add Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatProfile;