import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, MoreVertical, Send, Search, Bell, Home, User, X } from 'lucide-react';

// Sample data
const initialPosts = [
  {
    id: 1,
    user: {
      username: 'johndoe',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
    },
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    caption: 'Beautiful mountain view! #nature #mountains #travel',
    likes: 245,
    liked: false,
    saved: false,
    datePosted: '2 hours ago',
    isOwner: true,
    comments: [
      {
        id: 1,
        user: 'janedoe',
        profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
        text: 'Amazing shot!',
        replies: []
      }
    ]
  },
  {
    id: 2,
    user: {
      username: 'traveler_alex',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
    },
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    caption: 'Exploring new horizons 🌅 #adventure #sunset @johndoe',
    likes: 432,
    liked: false,
    saved: false,
    datePosted: '5 hours ago',
    isOwner: false,
    comments: []
  },
  {
    id: 3,
    user: {
      username: 'foodie_sarah',
      profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    caption: 'Delicious homemade pasta! #foodie #cooking #italian',
    likes: 189,
    liked: false,
    saved: false,
    datePosted: '1 day ago',
    isOwner: false,
    comments: []
  }
];

export default function FeedPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharePostId, setSharePostId] = useState(null);
  const [showComments, setShowComments] = useState({});
  const [showMenu, setShowMenu] = useState({});

  const toggleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const toggleSave = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, saved: !post.saved };
      }
      return post;
    }));
  };

  const toggleComments = (postId) => {
    setShowComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleMenu = (postId) => {
    setShowMenu(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleShare = (postId) => {
    setSharePostId(postId);
    setShowShareModal(true);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`https://example.com/post/${sharePostId}`);
    alert('Link copied to clipboard!');
    setShowShareModal(false);
  };

  const handleDelete = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== postId));
      setShowMenu({});
    }
  };

  const handleEdit = (postId) => {
    const newCaption = prompt('Edit caption:');
    if (newCaption !== null) {
      setPosts(posts.map(post => {
        if (post.id === postId) {
          return { ...post, caption: newCaption };
        }
        return post;
      }));
      setShowMenu({});
    }
  };

  const handleReport = (postId) => {
    alert('Post reported. Thank you for keeping our community safe.');
    setShowMenu({});
  };

  const addComment = (postId, commentText) => {
    if (!commentText.trim()) return;
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            id: Date.now(),
            user: 'currentuser',
            profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Current',
            text: commentText,
            replies: []
          }]
        };
      }
      return post;
    }));
  };

  const parseCaption = (caption) => {
    const parts = caption.split(/(\s+)/);
    return parts.map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <span key={index} className="text-blue-500 hover:underline cursor-pointer font-semibold">
            {part}
          </span>
        );
      } else if (part.startsWith('@')) {
        return (
          <span key={index} className="text-blue-500 hover:underline cursor-pointer font-semibold">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">SocialFeed</h1>
          <div className="flex items-center gap-6">
            <Home className="w-6 h-6 cursor-pointer hover:text-blue-600 transition" />
            <Search className="w-6 h-6 cursor-pointer hover:text-blue-600 transition" />
            <Bell className="w-6 h-6 cursor-pointer hover:text-blue-600 transition" />
            <User className="w-6 h-6 cursor-pointer hover:text-blue-600 transition" />
          </div>
        </div>
      </nav>

      {/* Main Feed Container */}
      <div className="pt-20 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                toggleLike={toggleLike}
                toggleSave={toggleSave}
                toggleComments={toggleComments}
                toggleMenu={toggleMenu}
                handleShare={handleShare}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
                handleReport={handleReport}
                showComments={showComments[post.id]}
                showMenu={showMenu[post.id]}
                parseCaption={parseCaption}
                addComment={addComment}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Share Post</h3>
              <X className="w-6 h-6 cursor-pointer" onClick={() => setShowShareModal(false)} />
            </div>
            <div className="space-y-3">
              <button
                onClick={copyLink}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Copy Link
              </button>
              <button className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Share to Facebook
              </button>
              <button className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Share to Twitter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PostCard({ 
  post, 
  toggleLike, 
  toggleSave, 
  toggleComments, 
  toggleMenu,
  handleShare, 
  handleDelete, 
  handleEdit, 
  handleReport,
  showComments,
  showMenu,
  parseCaption,
  addComment
}) {
  const [commentText, setCommentText] = useState('');

  const submitComment = () => {
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.user.profileImage}
            alt={post.user.username}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold cursor-pointer hover:underline">
              @{post.user.username}
            </p>
            <p className="text-sm text-gray-500">{post.datePosted}</p>
          </div>
        </div>
        {post.isOwner && (
          <div className="relative">
            <MoreVertical
              className="w-5 h-5 cursor-pointer hover:text-gray-700"
              onClick={() => toggleMenu(post.id)}
            />
            {showMenu && (
              <div className="absolute right-0 top-8 bg-white shadow-lg rounded-lg py-2 w-40 z-10 border border-gray-200">
                <button
                  onClick={() => handleEdit(post.id)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleReport(post.id)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  Report
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Image */}
      <img
        src={post.imageUrl}
        alt="Post content"
        className="w-full h-64 object-cover"
      />

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={() => toggleLike(post.id)}
            className="flex items-center gap-1 hover:text-red-600 transition"
          >
            <Heart
              className={`w-6 h-6 ${post.liked ? 'fill-red-600 text-red-600' : ''}`}
            />
            <span className="text-sm font-semibold">{post.likes}</span>
          </button>
          <button
            onClick={() => toggleComments(post.id)}
            className="flex items-center gap-1 hover:text-blue-600 transition"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-sm font-semibold">{post.comments.length}</span>
          </button>
          <button
            onClick={() => handleShare(post.id)}
            className="hover:text-green-600 transition"
          >
            <Share2 className="w-6 h-6" />
          </button>
          <button
            onClick={() => toggleSave(post.id)}
            className="ml-auto hover:text-yellow-600 transition"
          >
            <Bookmark
              className={`w-6 h-6 ${post.saved ? 'fill-yellow-600 text-yellow-600' : ''}`}
            />
          </button>
        </div>

        {/* Caption */}
        <div className="mb-3">
          <p className="text-sm">
            <span className="font-semibold mr-2">@{post.user.username}</span>
            {parseCaption(post.caption)}
          </p>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="border-t pt-3 mt-3">
            <div className="max-h-48 overflow-y-auto mb-3 space-y-3">
              {post.comments.map(comment => (
                <div key={comment.id} className="flex gap-2">
                  <img
                    src={comment.profileImage}
                    alt={comment.user}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold mr-1">@{comment.user}</span>
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && submitComment()}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={submitComment}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}