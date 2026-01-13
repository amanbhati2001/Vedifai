import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  ChevronDown, 
  BookOpen, 
  Clock,
  Calendar,
  User,
  Star,
  FileText,
  Search,
  X,
  PlayCircle,
  Film,
  Headphones,
  Bookmark,
  Share2,
  Filter,
  Eye
} from 'lucide-react';

const DownloadCenter = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItem, setExpandedItem] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Color constants
  const colors = {
    primary: '#4a6a27',
    secondary: '#8bc34a',
    light: '#f8faf7',
    dark: '#1a1a1a',
    white: '#ffffff'
  };

  const downloadItems = [
    {
      id: 1,
      subject: "Mathematics",
      subjectCode: "MATH101",
      title: "Algebra Basics Complete Notes",
      description: "Comprehensive notes covering all algebra concepts from basic to advanced level with solved examples.",
      duration: "2 hours",
      date: "2024-03-15",
      fileSize: "4.2 MB",
      fileType: "PDF",
      mediaType: "pdf",
      status: "available",
      topics: ["Linear Equations", "Quadratic Equations", "Polynomials", "Functions"],
      teacher: "Mr. Rajesh Kumar",
      rating: 4.8,
      lastUpdated: "2024-03-10",
      thumbnail: "📊",
      downloads: 245
    },
    {
      id: 2,
      subject: "Science",
      subjectCode: "SCI101",
      title: "Physics Laboratory Manual",
      description: "Complete lab manual with experiments, procedures, and safety guidelines for physics practical sessions.",
      duration: "3 hours",
      date: "2024-03-12",
      fileSize: "6.7 MB",
      fileType: "PDF",
      mediaType: "pdf",
      status: "available",
      topics: ["Mechanics", "Optics", "Electricity", "Thermodynamics"],
      teacher: "Ms. Priya Sharma",
      rating: 4.6,
      lastUpdated: "2024-03-08",
      thumbnail: "🔬",
      downloads: 189
    },
    {
      id: 3,
      subject: "Computer Science",
      subjectCode: "CS101",
      title: "Python Programming Full Course",
      description: "Complete Python programming course from basics to advanced concepts with hands-on projects.",
      duration: "8 hours",
      date: "2024-03-10",
      fileSize: "2.1 GB",
      fileType: "MP4",
      mediaType: "video",
      status: "available",
      topics: ["Basic Syntax", "Data Structures", "Algorithms", "OOP", "Projects"],
      teacher: "Mr. David Chen",
      rating: 4.9,
      lastUpdated: "2024-03-05",
      thumbnail: "🐍",
      videoDuration: "8:15:30",
      downloads: 312
    },
    {
      id: 4,
      subject: "English Literature",
      subjectCode: "ENG201",
      title: "Shakespeare Study Guide & Lectures",
      description: "Detailed analysis of Shakespeare's major works with video lectures and study materials.",
      duration: "5 hours",
      date: "2024-03-08",
      fileSize: "1.8 GB",
      fileType: "ZIP",
      mediaType: "mixed",
      status: "available",
      topics: ["Hamlet", "Macbeth", "Romeo & Juliet", "Sonnet Analysis"],
      teacher: "Dr. Sarah Wilson",
      rating: 4.7,
      lastUpdated: "2024-03-01",
      thumbnail: "🎭",
      videoDuration: "3:45:20",
      downloads: 156
    }
  ];

  // Filter options
  const subjects = [...new Set(downloadItems.map(item => item.subject))];
  const mediaTypes = [...new Set(downloadItems.map(item => item.mediaType))];

  // Filter function
  const filteredItems = downloadItems.filter(item => {
    const matchesSubject = selectedSubject === 'all' || item.subject === selectedSubject;
    const matchesType = selectedType === 'all' || item.mediaType === selectedType;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSubject && matchesType && matchesSearch;
  });

  const handleDownload = (item, e) => {
    e.stopPropagation();
    console.log(`Downloading: ${item.title}`);
    alert(`Starting download: ${item.title}`);
  };

  const toggleAccordion = (itemId) => {
    setExpandedItem(expandedItem === itemId ? null : itemId);
  };

  const getMediaTypeIcon = (mediaType) => {
    switch(mediaType) {
      case 'video': return <Film className="text-[#4a6a27]" size={18} />;
      case 'pdf': return <FileText className="text-[#4a6a27]" size={18} />;
      case 'mixed': return <Headphones className="text-[#4a6a27]" size={18} />;
      default: return <FileText className="text-[#4a6a27]" size={18} />;
    }
  };

  const getMediaTypeColor = (mediaType) => {
    switch(mediaType) {
      case 'video': return 'bg-[#e8f5e8] text-[#4a6a27] border-[#8bc34a]';
      case 'pdf': return 'bg-[#e8f5e8] text-[#4a6a27] border-[#8bc34a]';
      case 'mixed': return 'bg-[#e8f5e8] text-[#4a6a27] border-[#8bc34a]';
      default: return 'bg-[#e8f5e8] text-[#4a6a27] border-[#8bc34a]';
    }
  };

  const getMediaTypeText = (mediaType) => {
    switch(mediaType) {
      case 'video': return 'Video Course';
      case 'pdf': return 'Study Notes';
      case 'mixed': return 'Mixed Content';
      default: return 'Document';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-100 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#4a6a27] rounded-xl flex items-center justify-center">
                <Download className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1a1a1a]">Resource Center</h1>
                <p className="text-gray-600 text-sm">Download learning materials</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-[#8bc34a] rounded-full"></div>
              <span>{downloadItems.length} resources available</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-8"
        >
          {/* Search Bar */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search resources, topics, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4a6a27] focus:border-transparent bg-white text-base"
              />
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="sm:hidden absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-[#f8faf7] text-[#4a6a27] rounded-lg"
              >
                <Filter size={18} />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-3">
                <Filter className="text-[#4a6a27]" size={20} />
                <span className="font-semibold text-[#1a1a1a]">Filter Resources</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 flex-1 lg:flex-auto lg:justify-end">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-4 py-3 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4a6a27] focus:border-transparent bg-white flex-1"
                >
                  <option value="all">All Subjects</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>

                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-3 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4a6a27] focus:border-transparent bg-white flex-1"
                >
                  <option value="all">All Types</option>
                  <option value="video">Video Courses</option>
                  <option value="pdf">PDF Notes</option>
                  <option value="mixed">Mixed Content</option>
                </select>
              </div>

              <div className="bg-[#f8faf7] border border-[#8bc34a] rounded-xl p-4 text-center min-w-[120px]">
                <p className="text-lg font-bold text-[#4a6a27]">{filteredItems.length}</p>
                <p className="text-sm text-[#4a6a27]">Resources</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-lg text-[#1a1a1a]">
              Found <span className="font-bold text-[#4a6a27]">{filteredItems.length}</span> resources
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#4a6a27]"
              >
                Clear search
                <X size={16} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                {/* Card Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#f8faf7] rounded-xl flex items-center justify-center group-hover:bg-[#4a6a27] transition-colors">
                        <span className="text-xl">{item.thumbnail}</span>
                      </div>
                      <div>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${getMediaTypeColor(item.mediaType)}`}>
                          {getMediaTypeIcon(item.mediaType)}
                          {getMediaTypeText(item.mediaType)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Star className="text-yellow-500" size={14} />
                        <span className="font-semibold">{item.rating}</span>
                      </div>
                      <div className="text-xs text-gray-500">{item.downloads} downloads</div>
                    </div>
                  </div>

                  <h3 className="font-bold text-[#1a1a1a] text-lg mb-2 line-clamp-2 group-hover:text-[#4a6a27] transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-[#4a6a27] font-medium text-sm mb-3">
                    {item.subject} • {item.subjectCode}
                  </p>
                  
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="text-[#4a6a27]" size={16} />
                      <span>{item.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="text-[#4a6a27]" size={16} />
                      <span className="truncate">{item.teacher}</span>
                    </div>
                    {item.videoDuration && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <PlayCircle className="text-[#4a6a27]" size={16} />
                        <span>{item.videoDuration}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="text-[#4a6a27]" size={16} />
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-gray-600">
                      <span className="font-semibold text-[#1a1a1a]">{item.fileSize}</span> • {item.fileType}
                    </div>
                    <div className="text-xs text-gray-500">
                      Updated {new Date(item.lastUpdated).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleAccordion(item.id)}
                      className="flex-1 bg-[#f8faf7] text-[#4a6a27] py-3 px-4 rounded-xl hover:bg-[#4a6a27] hover:text-white transition-colors flex items-center gap-2 justify-center font-medium text-sm"
                    >
                      <Eye size={16} />
                      Details
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => handleDownload(item, e)}
                      className="flex-1 bg-[#4a6a27] text-white py-3 px-4 rounded-xl hover:bg-[#3a5520] transition-colors flex items-center gap-2 justify-center font-medium text-sm"
                    >
                      <Download size={16} />
                      Download
                    </motion.button>
                  </div>
                </div>

                {/* Expandable Content */}
                <AnimatePresence>
                  {expandedItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-100 bg-[#f8faf7]"
                    >
                      <div className="p-6">
                        {/* Topics */}
                        <div className="mb-4">
                          <h4 className="font-semibold text-[#1a1a1a] text-sm mb-3">Topics Covered</h4>
                          <div className="flex flex-wrap gap-2">
                            {item.topics.map((topic, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-2 bg-white text-[#4a6a27] rounded-lg text-sm font-medium border border-[#8bc34a]"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Additional Actions */}
                        <div className="flex gap-2">
                          <button 
                            className="flex-1 bg-white text-[#4a6a27] py-2 px-3 rounded-lg hover:bg-[#4a6a27] hover:text-white transition-colors flex items-center gap-2 justify-center text-sm font-medium border border-[#8bc34a]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Bookmark size={14} />
                            Save
                          </button>
                          <button 
                            className="flex-1 bg-white text-[#4a6a27] py-2 px-3 rounded-lg hover:bg-[#4a6a27] hover:text-white transition-colors flex items-center gap-2 justify-center text-sm font-medium border border-[#8bc34a]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Share2 size={14} />
                            Share
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white rounded-2xl border border-gray-100 mt-8"
          >
            <div className="w-20 h-20 bg-[#f8faf7] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-[#4a6a27]" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2">No resources found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DownloadCenter;