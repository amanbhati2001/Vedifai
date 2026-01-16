import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Video, Grid, Edit, X, Play, Plus, File, Share2, Facebook, Twitter, Instagram, Mail, MessageCircle, Link, Heart, MessageSquare, Send, ChevronLeft, ChevronRight, Download, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from "react-router-dom";


const ReelCreator = () => {
  const [activeTab, setActiveTab] = useState('reels');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showMediaViewer, setShowMediaViewer] = useState(false);
  const [showCoursesModal, setShowCoursesModal] = useState(false);
  const [selectedReelId, setSelectedReelId] = useState(null);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [commentText, setCommentText] = useState('');
  const fileInputRef = useRef(null);
  const postUploadInputRef = useRef(null);
  const profileImageInputRef = useRef(null);
  const videoRefs = useRef([]);
  const mediaViewerRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const navigate = useNavigate();


  const [profileData, setProfileData] = useState({
    name: 'Aman Bhati',
    username: '',
    bio: 'Make this space you...',
    stats: {
      posts: 7,
    },
    profileImage: 'AB',
    profileImageUrl: null
  });

  const [isEditing, setIsEditing] = useState(false);

  // Courses data
  const courses = [
    { 
      id: 1, 
      title: "Python Basics", 
      lessons: 12, 
      hours: 4.5,
      description: "Learn Python programming from scratch",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      id: 2, 
      title: "UX Fundamentals", 
      lessons: 8, 
      hours: 3.2,
      description: "Master user experience design principles",
      color: "from-purple-500 to-pink-500"
    },
    { 
      id: 3, 
      title: "Data Visualization", 
      lessons: 15, 
      hours: 6.0,
      description: "Create stunning data visualizations",
      color: "from-green-500 to-emerald-500"
    },
    { 
      id: 4, 
      title: "Brand Strategy", 
      lessons: 10, 
      hours: 4.1,
      description: "Build powerful brand strategies",
      color: "from-orange-500 to-red-500"
    },
    { 
      id: 5, 
      title: "Product Management", 
      lessons: 22, 
      hours: 12,
      description: "Become a successful product manager",
      color: "from-indigo-500 to-blue-500"
    },
    { 
      id: 6, 
      title: "Advanced React", 
      lessons: 18, 
      hours: 9.5,
      description: "Master advanced React concepts",
      color: "from-cyan-500 to-blue-500"
    }
  ];

  // Mock data for recent items
  const [recentItems, setRecentItems] = useState([
    { id: 1, name: 'Beach Sunset', duration: '0:15', type: 'video' },
    { id: 2, name: 'Workout Routine', duration: '0:30', type: 'video' },
    { id: 3, name: 'Recipe Tutorial', duration: '0:45', type: 'video' },
    { id: 4, name: 'Travel Vlog', duration: '1:00', type: 'video' },
  ]);

  // Mock video URLs for reels
  const videoUrls = [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  ];

  // Mock image URLs for posts
  const imageUrls = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b"
  ];

  // Initial posts data with real images and videos
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      type: 'image', 
      media: `${imageUrls[0]}?w=800&h=800&fit=crop`,
      thumbnail: '🌅',
      likes: 256,
      liked: false,
      comments: [
        { id: 1, user: 'User1', text: 'Beautiful sunset! 🌅', time: '2h ago' },
        { id: 2, user: 'User2', text: 'Amazing colors!', time: '1d ago' }
      ],
      shares: 12,
      caption: 'Beautiful sunset at the beach'
    },
    { 
      id: 2, 
      type: 'video', 
      media: videoUrls[1],
      thumbnail: '🏋️',
      likes: 189,
      liked: false,
      comments: [
        { id: 1, user: 'User3', text: 'Great workout! 💪', time: '5h ago' }
      ],
      shares: 8,
      caption: 'Morning workout routine'
    },
    { 
      id: 3, 
      type: 'image', 
      media: `${imageUrls[2]}?w=800&h=800&fit=crop`,
      thumbnail: '🍕',
      likes: 421,
      liked: false,
      comments: [
        { id: 1, user: 'User4', text: 'Yummy! 😋', time: '3h ago' },
        { id: 2, user: 'User5', text: 'Recipe please!', time: '2d ago' }
      ],
      shares: 23,
      caption: 'Delicious homemade pizza'
    },
    { 
      id: 4, 
      type: 'image', 
      media: `${imageUrls[3]}?w=800&h=800&fit=crop`,
      thumbnail: '✈️',
      likes: 312,
      liked: false,
      comments: [],
      shares: 15,
      caption: 'Travel adventures'
    },
    { 
      id: 5, 
      type: 'video', 
      media: videoUrls[4],
      thumbnail: '🎉',
      likes: 567,
      liked: false,
      comments: [
        { id: 1, user: 'User6', text: 'Looks fun! 🎊', time: '1h ago' }
      ],
      shares: 34,
      caption: 'Weekend celebrations'
    },
    { 
      id: 6, 
      type: 'image', 
      media: `${imageUrls[5]}?w=800&h=800&fit=crop`,
      thumbnail: '📸',
      likes: 234,
      liked: false,
      comments: [
        { id: 1, user: 'User7', text: 'Nice shot! 📷', time: '6h ago' }
      ],
      shares: 9,
      caption: 'Photography session'
    },
  ]);

  // Updated reels data with video URLs and interactive features
  const [reels, setReels] = useState([
    { 
      id: 1, 
      thumbnail: '🟢', 
      videoUrl: videoUrls[0],
      likes: 1200,
      comments: [
        { id: 1, user: 'User1', text: 'Amazing! 👏', time: '2h ago' },
        { id: 2, user: 'User2', text: 'Love this! ❤️', time: '1d ago' }
      ],
      shares: 45,
      liked: false,
      isPlaying: false 
    },
    { 
      id: 2, 
      thumbnail: '🟡', 
      videoUrl: videoUrls[1],
      likes: 2500,
      comments: [
        { id: 1, user: 'User3', text: 'So beautiful! 😍', time: '5h ago' }
      ],
      shares: 89,
      liked: false,
      isPlaying: false 
    },
    { 
      id: 3, 
      thumbnail: '🔴', 
      videoUrl: videoUrls[2],
      likes: 3100,
      comments: [
        { id: 1, user: 'User4', text: 'Great content! 👍', time: '3h ago' },
        { id: 2, user: 'User5', text: 'Keep it up! 🔥', time: '2d ago' }
      ],
      shares: 123,
      liked: false,
      isPlaying: false 
    },
    { 
      id: 4, 
      thumbnail: '🔵', 
      videoUrl: videoUrls[3],
      likes: 856,
      comments: [],
      shares: 23,
      liked: false,
      isPlaying: false 
    },
  ]);

  // Mock data for templates
  const templates = [
    { id: 1, name: 'Travel', color: 'bg-red-400' },
    { id: 2, name: 'Fitness', color: 'bg-teal-400' },
    { id: 3, name: 'Food', color: 'bg-yellow-400' },
    { id: 4, name: 'Lifestyle', color: 'bg-green-400' },
    { id: 5, name: 'Music', color: 'bg-purple-400' },
  ];

  // Handle profile image upload
  const handleProfileImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileData(prev => ({
          ...prev,
          profileImageUrl: e.target.result,
          profileImage: null
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle post upload (image or video)
  const handlePostUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const isVideo = file.type.includes('video');
        const newPost = {
          id: posts.length + 1,
          type: isVideo ? 'video' : 'image',
          media: e.target.result,
          thumbnail: isVideo ? '🎬' : '🖼️',
          likes: 0,
          liked: false,
          comments: [],
          shares: 0,
          caption: file.name.split('.')[0] || 'New Post'
        };
        
        setPosts(prev => [newPost, ...prev]);
        
        setProfileData(prev => ({
          ...prev,
          stats: {
            ...prev.stats,
            posts: prev.stats.posts + 1
          }
        }));
        
        setShowUploadModal(false);
        setActiveTab('posts');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileUpdate = () => {
    setIsEditing(false);
  };

  const handleTakePhoto = () => {
    // Open file picker for photo
    if (profileImageInputRef.current) {
      profileImageInputRef.current.click();
    }
    setShowCamera(false);
  };

  const handleShare = (platform, isPost = false, mediaId = null) => {
    let shareUrl, shareText;
    
    if (isPost && mediaId) {
      shareUrl = `https://reelsapp.com/post/${mediaId}`;
      const post = posts.find(p => p.id === mediaId);
      shareText = `Check out this ${post?.type === 'video' ? 'video' : 'photo'} by ${profileData.name}!`;
    } else {
      shareUrl = `https://reelsapp.com/profile/${profileData.username}`;
      shareText = `Check out ${profileData.name}'s profile on Reels!`;
    }
    
    switch(platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'instagram':
        alert('Share to Instagram (would open Instagram app in real implementation)');
        break;
      case 'email':
        window.open(`mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        alert('Link copied to clipboard!');
        break;
      case 'download':
        if (isPost && mediaId) {
          const post = posts.find(p => p.id === mediaId);
          if (post) {
            const link = document.createElement('a');
            link.href = post.media;
            link.download = `post_${mediaId}.${post.type === 'video' ? 'mp4' : 'jpg'}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
        }
        break;
    }
    
    setShowShareModal(false);
    setSelectedPostId(null);
  };

  // Handle reel sharing
  const handleReelShare = (reelId) => {
    setSelectedReelId(reelId);
    setShowShareModal(true);
  };

  // Handle post sharing
  const handlePostShare = (postId) => {
    setSelectedPostId(postId);
    setShowShareModal(true);
  };

  // Handle like on post
  const handlePostLike = (postId) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const newLiked = !post.liked;
        const likeChange = newLiked ? 1 : -1;
        return {
          ...post,
          liked: newLiked,
          likes: post.likes + likeChange
        };
      }
      return post;
    }));
  };

  // Handle like on reel
  const handleReelLike = (reelId) => {
    setReels(prev => prev.map(reel => {
      if (reel.id === reelId) {
        const newLiked = !reel.liked;
        const likeChange = newLiked ? 1 : -1;
        return {
          ...reel,
          liked: newLiked,
          likes: reel.likes + likeChange
        };
      }
      return reel;
    }));
  };

  // Handle comment on post
  const handlePostComment = (postId) => {
    setSelectedPostId(postId);
    setShowCommentModal(true);
  };

  // Handle comment on reel
  const handleReelComment = (reelId) => {
    setSelectedReelId(reelId);
    setShowCommentModal(true);
  };

  // Handle adding new comment
  const handleAddComment = () => {
    if (!commentText.trim()) return;

    if (selectedPostId) {
      setPosts(prev => prev.map(post => {
        if (post.id === selectedPostId) {
          const newComment = {
            id: post.comments.length + 1,
            user: profileData.name,
            text: commentText,
            time: 'Just now'
          };
          return {
            ...post,
            comments: [newComment, ...post.comments]
          };
        }
        return post;
      }));
    } else if (selectedReelId) {
      setReels(prev => prev.map(reel => {
        if (reel.id === selectedReelId) {
          const newComment = {
            id: reel.comments.length + 1,
            user: profileData.name,
            text: commentText,
            time: 'Just now'
          };
          return {
            ...reel,
            comments: [newComment, ...reel.comments]
          };
        }
        return reel;
      }));
    }

    setCommentText('');
  };

  // Handle media viewer (open post in full screen)
  const handleMediaViewer = (post) => {
    setSelectedMedia(post);
    setShowMediaViewer(true);
    setMuted(true);
  };

  const shareOptions = [
    { platform: 'whatsapp', icon: <MessageCircle size={24} />, label: 'WhatsApp', color: 'bg-green-500' },
    { platform: 'facebook', icon: <Facebook size={24} />, label: 'Facebook', color: 'bg-blue-600' },
    { platform: 'twitter', icon: <Twitter size={24} />, label: 'Twitter', color: 'bg-blue-400' },
    { platform: 'instagram', icon: <Instagram size={24} />, label: 'Instagram', color: 'bg-pink-600' },
    { platform: 'email', icon: <Mail size={24} />, label: 'Email', color: 'bg-gray-600' },
    { platform: 'copy', icon: <Link size={24} />, label: 'Copy Link', color: 'bg-gray-800' },
  ];

  const sharePostOptions = [
    { platform: 'whatsapp', icon: <MessageCircle size={24} />, label: 'WhatsApp', color: 'bg-green-500' },
    { platform: 'facebook', icon: <Facebook size={24} />, label: 'Facebook', color: 'bg-blue-600' },
    { platform: 'twitter', icon: <Twitter size={24} />, label: 'Twitter', color: 'bg-blue-400' },
    { platform: 'instagram', icon: <Instagram size={24} />, label: 'Instagram', color: 'bg-pink-600' },
    { platform: 'email', icon: <Mail size={24} />, label: 'Email', color: 'bg-gray-600' },
    { platform: 'copy', icon: <Link size={24} />, label: 'Copy Link', color: 'bg-gray-800' },
    { platform: 'download', icon: <Download size={24} />, label: 'Download', color: 'bg-purple-600' },
  ];

  const handleReelClick = (index) => {
    // Pause all videos first
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index) {
        video.pause();
      }
    });

    // Play selected video
    const video = videoRefs.current[index];
    if (video) {
      if (video.paused) {
        video.play();
        setReels(prev => prev.map((reel, i) => ({
          ...reel,
          isPlaying: i === index
        })));
      } else {
        video.pause();
        setReels(prev => prev.map((reel, i) => ({
          ...reel,
          isPlaying: false
        })));
      }
    }
  };

  const handleScroll = (e) => {
    if (activeTab === 'reels') {
      const container = e.target;
      const scrollTop = container.scrollTop;
      const itemHeight = 500;
      const newIndex = Math.floor(scrollTop / itemHeight);
      
      if (newIndex !== currentVideoIndex && newIndex < reels.length) {
        // Pause current video
        const currentVideo = videoRefs.current[currentVideoIndex];
        if (currentVideo) {
          currentVideo.pause();
        }

        // Play new video
        const newVideo = videoRefs.current[newIndex];
        if (newVideo) {
          newVideo.play();
        }

        setCurrentVideoIndex(newIndex);
        setReels(prev => prev.map((reel, i) => ({
          ...reel,
          isPlaying: i === newIndex
        })));
      }
    }
  };

  // Format number with K, M suffixes
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  // Hidden file input for profile image
  useEffect(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.style.display = 'none';
    input.onchange = handleProfileImageUpload;
    profileImageInputRef.current = input;
    document.body.appendChild(input);

    const postInput = document.createElement('input');
    postInput.type = 'file';
    postInput.accept = 'image/*,video/*';
    postInput.style.display = 'none';
    postInput.onchange = handlePostUpload;
    postUploadInputRef.current = postInput;
    document.body.appendChild(postInput);

    return () => {
      document.body.removeChild(input);
      document.body.removeChild(postInput);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-white">
      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="video/*,image/*"
        onChange={handlePostUpload}
      />

      {/* Main Container */}
      <div className="w-full bg-white min-h-screen shadow-lg">

        {/* Simplified Header */}
       <div className="flex justify-between items-center p-4 md:p-6 border-b border-gray-200">
  <h1 className="font-semibold text-gray-800 text-lg md:text-xl">
    Reels
  </h1>

  <div className="flex items-center gap-3">
    {/* Camera Button */}
    <button 
      onClick={() => setShowCamera(true)}
      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
    >
      <Camera size={24} className="text-gray-700" />
    </button>

    {/* ❌ Back / Close Button */}
    <button
      onClick={() => navigate(-1)}
      className="p-2 hover:bg-red-100 rounded-full transition-colors"
    >
      <X size={24} className="text-red-500" />
    </button>
  </div>
</div>


        {/* Profile Section */}
        <div className="p-4 md:p-6 lg:p-8">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8">
            <div className="flex items-center space-x-4 md:space-x-6 mb-4 md:mb-0">
              <div className="relative">
                <div 
                  className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full border-4 border-white shadow-lg flex items-center justify-center bg-gradient-to-r from-green-400 to-green-600 overflow-hidden cursor-pointer"
                  onClick={() => profileImageInputRef.current?.click()}
                >
                  {profileData.profileImageUrl ? (
                    <img 
                      src={profileData.profileImageUrl} 
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl md:text-3xl lg:text-4xl text-white">{profileData.profileImage}</span>
                  )}
                </div>
                <button 
                  onClick={() => profileImageInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <Camera size={16} className="text-gray-700" />
                </button>
              </div>
              <div className="space-y-1 md:space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">{profileData.name}</h2>
                </div>
                <p className="text-gray-600 text-sm md:text-base">
                  <span className="font-medium">{profileData.stats.posts} posts</span> 
                </p>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
                <button 
                onClick={() => setShowCoursesModal(true)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                All Courses
              </button>
              <button 
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Edit profile
              </button>
              <button 
                onClick={() => setShowShareModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg text-sm hover:opacity-90 transition-opacity"
              >
                Share profile
              </button>
            </div>
          </div>

          {/* Profile Info */}
          <div className="mb-6 md:mb-8">
            {isEditing ? (
              <div className="space-y-4 p-4 bg-gray-50 rounded-xl">
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Name"
                />
                <input
                  type="text"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Bio"
                />
                <div className="flex space-x-3">
                  <button 
                    onClick={handleProfileUpdate}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-medium"
                  >
                    Save Changes
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 md:mb-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800">{profileData.name}</h3>
                    <p className="text-gray-600">{profileData.username}</p>
                  </div>
                  {/* Mobile action buttons */}
                  <div className="flex md:hidden items-center space-x-2 mt-3">
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                    >
                      Edit profile
                    </button>
                    <button 
                      onClick={() => setShowShareModal(true)}
                      className="px-3 py-2 bg-green-500 text-white rounded-lg text-sm"
                    >
                      Share
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 text-base md:text-lg">{profileData.bio}</p>
              </div>
            )}
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-200 mb-6 md:mb-8">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 py-3 md:py-4 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 ${activeTab === 'posts' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Grid size={20} className="md:mr-1" />
              <span className="text-sm md:text-base">Posts ({posts.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('reels')}
              className={`flex-1 py-3 md:py-4 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 ${activeTab === 'reels' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Video size={20} className="md:mr-1" />
              <span className="text-sm md:text-base">Reels ({reels.length})</span>
            </button>
            <button
              onClick={() => {
                setShowUploadModal(true);
              }}
              className={`flex-1 py-3 md:py-4 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 ${activeTab === 'upload' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Upload size={20} className="md:mr-1" />
              <span className="text-sm md:text-base">Upload</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="overflow-y-auto max-h-[500px]" onScroll={handleScroll}>
            {activeTab === 'posts' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {posts.map(post => (
                  <div 
                    key={post.id} 
                    className="relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group cursor-pointer"
                    onClick={() => handleMediaViewer(post)}
                  >
                    {/* Post Thumbnail */}
                    {post.type === 'image' ? (
                      <img 
                        src={post.media} 
                        alt={post.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <video
                          src={post.media}
                          className="w-full h-full object-cover"
                          muted
                          loop
                          playsInline
                          onMouseEnter={(e) => e.target.play()}
                          onMouseLeave={(e) => e.target.pause()}
                        />
                        <div className="absolute bottom-2 right-2 bg-black/50 rounded-full p-1">
                          <Play size={16} className="text-white" />
                        </div>
                      </div>
                    )}
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex items-center space-x-4 text-white">
                        <div className="flex items-center">
                          <Heart 
                            size={20} 
                            className={`mr-1 ${post.liked ? 'fill-red-500 text-red-500' : ''}`} 
                          />
                          <span className="text-sm font-bold">{formatNumber(post.likes)}</span>
                        </div>
                        <div className="flex items-center">
                          <MessageSquare size={20} className="mr-1" />
                          <span className="text-sm font-bold">{post.comments.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reels' && (
              <div className="grid grid-cols-1 gap-4">
                {reels.map((reel, index) => (
                  <div 
                    key={reel.id} 
                    className="relative h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 cursor-pointer group"
                    onClick={() => handleReelClick(index)}
                  >
                    {/* Video Player */}
                    <video
                      ref={el => videoRefs.current[index] = el}
                      src={reel.videoUrl}
                      className="absolute inset-0 w-full h-full object-cover"
                      loop
                      muted
                      playsInline
                    />
                    
                    {/* Video Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {/* Play/Pause Indicator */}
                      {reel.isPlaying ? (
                        <div className="absolute top-4 left-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full animate-pulse">
                          ▶ Playing
                        </div>
                      ) : (
                        <div className="absolute top-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                          ⏸ Paused
                        </div>
                      )}
                      
                      {/* Video Stats Bottom Bar */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          {/* Left Side - Stats */}
                          <div className="flex items-center space-x-4">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReelLike(reel.id);
                              }}
                              className="flex flex-col items-center space-y-1"
                            >
                              <div className={`p-2 rounded-full ${reel.liked ? 'bg-red-500/20' : 'bg-white/20'} backdrop-blur-sm hover:scale-110 transition-transform`}>
                                <Heart 
                                  size={20} 
                                  className={reel.liked ? 'fill-red-500 text-red-500' : 'text-white'} 
                                />
                              </div>
                              <span className="text-white text-xs font-bold">
                                {formatNumber(reel.likes)}
                              </span>
                            </button>
                            
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReelComment(reel.id);
                              }}
                              className="flex flex-col items-center space-y-1"
                            >
                              <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:scale-110 transition-transform">
                                <MessageSquare size={20} className="text-white" />
                              </div>
                              <span className="text-white text-xs font-bold">
                                {reel.comments.length}
                              </span>
                            </button>
                            
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReelShare(reel.id);
                              }}
                              className="flex flex-col items-center space-y-1"
                            >
                              <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm hover:scale-110 transition-transform">
                                <Share2 size={20} className="text-white" />
                              </div>
                              <span className="text-white text-xs font-bold">
                                {reel.shares}
                              </span>
                            </button>
                          </div>
                          
                          {/* Right Side - Play Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReelClick(index);
                            }}
                            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                          >
                            {reel.isPlaying ? (
                              <div className="w-6 h-6 flex items-center justify-center">
                                <div className="h-6 w-1 bg-white mx-0.5"></div>
                                <div className="h-6 w-1 bg-white mx-0.5"></div>
                              </div>
                            ) : (
                              <Play size={24} className="text-white" fill="white" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800/50">
                      <div 
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${(index / (reels.length - 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Courses Modal */}
        {showCoursesModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl h-[90vh] flex flex-col">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-xl font-bold text-gray-800">All Courses</h3>
                <button 
                  onClick={() => setShowCoursesModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map(course => (
                    <div 
                      key={course.id} 
                      className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
                    >
                      {/* Course Header */}
                      
                      {/* Course Content */}
                      <div className="p-5">
                        <h4 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h4>
                        <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                        
                        {/* Course Stats */}
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <File size={16} className="mr-1" />
                            <span>{course.lessons} Lessons</span>
                          </div>
                          <div className="flex items-center">
                            <Play size={16} className="mr-1" />
                            <span>{course.hours} hours</span>
                          </div>
                        </div>
                        
                        {/* Enroll Button */}
                        <button className="w-full py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity">
                          Enroll Now
                        </button>
                      </div>
                      
                      {/* Course Footer */}
                      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Beginner Friendly</span>
                          <span className="text-sm font-medium text-green-600">Free</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* No Courses Message */}
                {courses.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <File size={32} className="text-gray-400" />
                    </div>
                    <h4 className="text-lg font-medium text-gray-700 mb-2">No Courses Available</h4>
                    <p className="text-gray-500">Check back later for new courses</p>
                  </div>
                )}
              </div>
              
              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">
                      Showing <span className="font-medium">{courses.length}</span> courses
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowCoursesModal(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Media Viewer Modal (for posts) */}
        {showMediaViewer && selectedMedia && (
          <div className="fixed inset-0 bg-black z-50 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center p-4 bg-black/80 text-white">
              <button 
                onClick={() => setShowMediaViewer(false)}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="font-semibold">{selectedMedia.caption}</h3>
              <div className="w-10"></div> {/* Spacer for centering */}
            </div>
            
            {/* Media Content */}
            <div className="flex-1 flex items-center justify-center p-4">
              {selectedMedia.type === 'image' ? (
                <img 
                  src={selectedMedia.media} 
                  alt={selectedMedia.caption}
                  className="max-w-[80vw] max-h-[70vh] object-contain rounded-lg"
                  ref={mediaViewerRef}
                />
              ) : (
                <div className="relative w-full max-w-2xl">
                  <video
                    src={selectedMedia.media}
                    className="w-full rounded-lg"
                    controls
                    autoPlay
                    muted={muted}
                    ref={mediaViewerRef}
                  />
                  <button
                    onClick={() => setMuted(!muted)}
                    className="absolute bottom-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                </div>
              )}
            </div>
            
            {/* Footer with Actions */}
            <div className="p-6 bg-black/80 text-white">
              {/* Stats */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-6">
                  <button 
                    onClick={() => handlePostLike(selectedMedia.id)}
                    className="flex flex-col items-center space-y-1"
                  >
                    <div className={`p-2 rounded-full ${selectedMedia.liked ? 'bg-red-500/20' : 'bg-white/20'} hover:scale-110 transition-transform`}>
                      <Heart 
                        size={24} 
                        className={selectedMedia.liked ? 'fill-red-500 text-red-500' : ''} 
                      />
                    </div>
                    <span className="text-xs font-bold">
                      {formatNumber(selectedMedia.likes)}
                    </span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      setShowMediaViewer(false);
                      setTimeout(() => handlePostComment(selectedMedia.id), 300);
                    }}
                    className="flex flex-col items-center space-y-1"
                  >
                    <div className="p-2 rounded-full bg-white/20 hover:scale-110 transition-transform">
                      <MessageSquare size={24} />
                    </div>
                    <span className="text-xs font-bold">
                      {selectedMedia.comments.length}
                    </span>
                  </button>
                  
                  <button 
                    onClick={() => {
                      setShowMediaViewer(false);
                      setTimeout(() => handlePostShare(selectedMedia.id), 300);
                    }}
                    className="flex flex-col items-center space-y-1"
                  >
                    <div className="p-2 rounded-full bg-white/20 hover:scale-110 transition-transform">
                      <Share2 size={24} />
                    </div>
                    <span className="text-xs font-bold">
                      {selectedMedia.shares}
                    </span>
                  </button>
                </div>
                
                <button 
                  onClick={() => handleShare('download', true, selectedMedia.id)}
                  className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                >
                  <Download size={20} />
                </button>
              </div>
              
              {/* Caption */}
              <div className="mb-4">
                <h4 className="font-bold text-lg mb-1">{profileData.name}</h4>
                <p className="text-gray-300">{selectedMedia.caption}</p>
              </div>
              
              {/* View Comments Button */}
              {selectedMedia.comments.length > 0 && (
                <button
                  onClick={() => {
                    setShowMediaViewer(false);
                    setTimeout(() => handlePostComment(selectedMedia.id), 300);
                  }}
                  className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                >
                  View all {selectedMedia.comments.length} comments
                </button>
              )}
            </div>
          </div>
        )}

        {/* Camera Modal */}
        {showCamera && (
          <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
            <div className="absolute top-4 left-4">
              <button 
                onClick={() => setShowCamera(false)}
                className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            <div className="relative w-full max-w-md h-96 bg-gray-900 rounded-lg overflow-hidden">
              {/* Camera preview */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                <div className="text-white text-center">
                  <Camera size={64} className="mx-auto mb-4" />
                  <p className="text-xl">Upload Profile Picture</p>
                  <p className="text-sm opacity-75 mt-2">Choose from your gallery</p>
                </div>
              </div>
              
              {/* Camera controls */}
              <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center">
                <button 
                  onClick={handleTakePhoto}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <div className="w-14 h-14 bg-white border-4 border-gray-800 rounded-full"></div>
                </button>
              </div>
            </div>
            
            <p className="text-white mt-4 text-center">
              Click to upload profile picture<br />
              <span className="text-sm opacity-75">Supports JPG, PNG, GIF</span>
            </p>
          </div>
        )}

        {/* Comment Modal */}
        {showCommentModal && (selectedPostId || selectedReelId) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md h-[80vh] flex flex-col">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-lg md:text-xl font-semibold">
                  {selectedPostId ? 'Post Comments' : 'Reel Comments'}
                </h3>
                <button onClick={() => {
                  setShowCommentModal(false);
                  setSelectedPostId(null);
                  setSelectedReelId(null);
                }}>
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                {(() => {
                  let comments = [];
                  if (selectedPostId) {
                    const post = posts.find(p => p.id === selectedPostId);
                    comments = post?.comments || [];
                  } else if (selectedReelId) {
                    const reel = reels.find(r => r.id === selectedReelId);
                    comments = reel?.comments || [];
                  }
                  
                  return (
                    <>
                      {comments.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          No comments yet. Be the first to comment!
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {comments.map(comment => (
                            <div key={comment.id} className="flex items-start space-x-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white text-sm">
                                {comment.user.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                  <span className="font-semibold">{comment.user}</span>
                                  <span className="text-xs text-gray-500">{comment.time}</span>
                                </div>
                                <p className="text-gray-700 mt-1">{comment.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
              
              <div className="border-t p-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddComment();
                      }
                    }}
                  />
                  <button
                    onClick={handleAddComment}
                    disabled={!commentText.trim()}
                    className={`p-3 rounded-lg ${commentText.trim() ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-200 text-gray-400'}`}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Share Modal (for profile, reels and posts) */}
        {showShareModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-lg md:text-xl font-semibold">
                  {selectedReelId ? 'Share Reel' : selectedPostId ? 'Share Post' : 'Share Profile'}
                </h3>
                <button onClick={() => {
                  setShowShareModal(false);
                  setSelectedReelId(null);
                  setSelectedPostId(null);
                }}>
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6">
                {selectedReelId ? (
                  // Share reel content
                  <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-xl">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play size={24} className="text-gray-700" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Reel #{selectedReelId}</h4>
                      <p className="text-sm text-gray-600">
                        {reels.find(r => r.id === selectedReelId)?.likes || 0} likes
                      </p>
                    </div>
                  </div>
                ) : selectedPostId ? (
                  // Share post content
                  <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                      {(() => {
                        const post = posts.find(p => p.id === selectedPostId);
                        if (!post) return null;
                        
                        return post.type === 'image' ? (
                          <img 
                            src={post.media} 
                            alt="Post"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Play size={20} className="text-gray-700" />
                          </div>
                        );
                      })()}
                    </div>
                    <div>
                      <h4 className="font-semibold">Post #{selectedPostId}</h4>
                      <p className="text-sm text-gray-600">
                        {posts.find(p => p.id === selectedPostId)?.likes || 0} likes
                      </p>
                    </div>
                  </div>
                ) : (
                  // Share profile content
                  <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center">
                      {profileData.profileImageUrl ? (
                        <img 
                          src={profileData.profileImageUrl} 
                          alt="Profile"
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-xl text-white">{profileData.profileImage}</span>
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold">{profileData.name}</h4>
                      <p className="text-sm text-gray-600">{profileData.username}</p>
                    </div>
                  </div>
                )}
                
                <div className="grid grid-cols-3 gap-4">
                  {(selectedPostId ? sharePostOptions : shareOptions).map((option) => (
                    <button
                      key={option.platform}
                      onClick={() => {
                        if (selectedReelId) {
                          handleShare(option.platform, false, selectedReelId);
                        } else if (selectedPostId) {
                          handleShare(option.platform, true, selectedPostId);
                        } else {
                          handleShare(option.platform);
                        }
                      }}
                      className={`${option.color} text-white p-4 rounded-xl flex flex-col items-center justify-center space-y-2 hover:opacity-90 transition-opacity`}
                    >
                      {option.icon}
                      <span className="text-xs font-medium">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg md:max-w-xl mx-auto max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-lg md:text-xl font-semibold">Create New Post</h3>
                <button onClick={() => setShowUploadModal(false)}>
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 space-y-8">
                {/* Create New Section */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-700 text-lg">Create New Post</h4>
                  <button
                    onClick={() => postUploadInputRef.current?.click()}
                    className="flex items-center w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:bg-gray-50 cursor-pointer transition-all hover:border-green-400"
                  >
                    <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r from-green-500 to-green-600 text-white text-2xl font-bold rounded-lg mr-4">
                      <Plus size={24} />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 text-base md:text-lg">Choose from album</p>
                      <p className="text-sm md:text-base text-gray-500">Select video or photo</p>
                    </div>
                  </button>
                </div>

                {/* Recent Items */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-gray-700 text-lg">Recents ({recentItems.length})</h4>
                    <button className="text-sm md:text-base font-medium text-green-500 hover:text-green-600 transition-colors">
                      See all
                    </button>
                  </div>
                  <div className="space-y-3">
                    {recentItems.map(item => (
                      <div key={item.id} className="flex items-center p-3 md:p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group">
                        <div className="relative w-16 h-16 md:w-20 md:h-20 bg-gray-200 rounded-lg flex items-center justify-center mr-4 overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400"></div>
                          <Play size={20} className="text-gray-700 relative z-10" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-800 text-base md:text-lg">{item.name}</p>
                          <p className="text-sm md:text-base text-gray-500">{item.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Templates */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-gray-700 text-lg">Templates</h4>
                    <button className="text-sm md:text-base font-medium text-green-500 hover:text-green-600 transition-colors">
                      See all
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                    {templates.map(template => (
                      <div key={template.id} className="cursor-pointer group">
                        <div className={`${template.color} aspect-square rounded-xl flex items-center justify-center mb-2 group-hover:scale-105 transition-transform duration-200`}>
                          <span className="text-2xl md:text-3xl">🎬</span>
                        </div>
                        <p className="text-sm md:text-base font-medium text-gray-700 text-center">{template.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReelCreator;