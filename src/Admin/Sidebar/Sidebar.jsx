import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  BarChart3, 
  MessageSquare, 
  Megaphone, 
  CreditCard, 
  Users2, 
  Award, 
  DollarSign, 
  Shield, 
  UserCheck,
  LogOut,
  Menu,
  X,
  Search,
  MessageCircle,
  ChevronDown,
  Bell,
  Settings
} from 'lucide-react';
import './Sidebar.css'

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobile && isSidebarOpen && 
          !event.target.closest('.sid-sidebar') && 
          !event.target.closest('.sid-hamburger-btn')) {
        setIsSidebarOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, isSidebarOpen]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleItemClick = (itemName) => {
    setActiveItem(itemName);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

 const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { name: "Courses", icon: BookOpen, path: "/admin/courses" },
  { name: "User Management", icon: Users, path: "/admin/user-management" },
  { name: "Analytics and Report", icon: BarChart3, path: "/admin/analytics" },
  { name: "Communication", icon: MessageSquare, path: "/admin/communication" },
  { name: "Ads Run", icon: Megaphone, path: "/admin/ads" },
  { name: "Pay Management", icon: CreditCard, path: "/admin/pay-management" },
  { name: "Community", icon: Users2, path: "/admin/community" },
  { name: "Scholarship", icon: Award, path: "/admin/scholarship" },
  { name: "Revenue", icon: DollarSign, path: "/admin/revenue" },
  { name: "Permission", icon: Shield, path: "/admin/permit" },
  { name: "Relationship Manager", icon: UserCheck, path: "/admin/relationship-manager" },
  { name: "Teacher Onboarding", icon: Users, path: "/admin/teacher-onboarding" },
];

  // Animation variants
  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    },
    closed: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    }
  };

  const itemVariants = {
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30
      }
    },
    closed: {
      opacity: 0,
      x: -20,
      transition: { duration: 0.2 }
    }
  };

  const userMenuVariants = {
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 30
      }
    },
    closed: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  };

  return (
    <>
      {/* Header */}
      <header className="sid-header-main">
        <div className="sid-header-container">
          {/* Left Section - Logo */}
          <div className="sid-header-left">
            <motion.div
              className="sid-header-logo"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src="./assets/images/logo.jpg"
                alt="Logo"
                onClick={() => navigate("/")}
                className="sid-logo-img"
              />
              <span className="sid-logo-text">EduPlatform</span>
            </motion.div>
          </div>

          {/* Center Section - Search Bar */}
          <motion.div
            className="sid-header-search"
            whileFocus={{ scale: 1.02 }}
          >
            <div className="sid-search-wrapper">
              <Search className="sid-search-icon" size={20} />
              <input
                type="text"
                placeholder="Search courses, users, analytics..."
                className="sid-search-input"
              />
            </div>
          </motion.div>

          <div className="sid-header-right">
           
            {/* Show icons only on desktop */}
            {!isMobile && (
              <>
                <motion.div
                  className="sid-icon-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => navigate("/chat")}
                >
                  <MessageCircle size={22} className="sid-chat-icon" />
                </motion.div>

                <motion.div
                  className="sid-icon-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Bell size={22} className="sid-bell-icon" />
                </motion.div>

                <motion.div
                  className="sid-icon-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Settings size={22} className="sid-settings-icon" />
                </motion.div>
              </>
            )}

            {/* User Profile */}
            <div className="sid-user-profile">
              <motion.div 
                className="sid-user-container"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format" 
                  alt="User" 
                  className="sid-user-avatar"
                />
                {!isMobile && (
                  <div className="sid-user-info">
                    <span className="sid-user-name">Vishnu</span>
                    <span className="sid-user-role">Administrator</span>
                  </div>
                )}
                <motion.div 
                  animate={{ rotate: userMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} className="sid-user-arrow" />
                </motion.div>
              </motion.div>
              
              {/* User Dropdown Menu */}
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    className="sid-user-menu"
                    variants={userMenuVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                  >
                    <button className="sid-user-menu-item">
                      <UserCheck size={16} />
                      <span>Profile</span>
                    </button>
                    <button className="sid-user-menu-item">
                      <Settings size={16} />
                      <span>Settings</span>
                    </button>
                    <div className="sid-user-menu-divider"></div>
                    <button className="sid-user-menu-item sid-user-menu-logout">
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
             {isMobile && (
              <motion.button
                className="sid-hamburger-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleSidebar}
                aria-label="Toggle menu"
              >
                <Menu size={22} className="sid-hamburger-icon" />
              </motion.button>
            )}

          </div>
        </div>
      </header>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div
            className="sid-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>
      
      {/* Sidebar - Covers entire screen including header on mobile */}
      <AnimatePresence>
        {(isSidebarOpen || !isMobile) && (
          <motion.div
            className={`sid-sidebar ${isMobile ? 'sid-sidebar-mobile' : ''}`}
            variants={sidebarVariants}
            initial={isMobile ? "closed" : "open"}
            animate={isMobile ? (isSidebarOpen ? "open" : "closed") : "open"}
            exit="closed"
          >
            {/* Mobile Header inside Sidebar */}
            {isMobile && (
              <div className="sid-sidebar-mobile-header">
                <div className="sid-sidebar-mobile-logo">
                  <div className="sid-sidebar-logo-icon"><img src="./assets/images/logo.png" alt="" /></div>
                  <span className="sid-sidebar-logo-text">Vedifai</span>
                </div>
                <motion.button
                  className="sid-close-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsSidebarOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </motion.button>
              </div>
            )}

            {/* Desktop Sidebar Header */}
            {!isMobile && (
              <div className="sid-sidebar-header">
                <div className="sid-sidebar-logo">
                  <div className="sid-sidebar-logo-icon"><img src="./assets/images/logo.jpg" alt="" /></div>
                  <span className="sid-sidebar-logo-text">Vedifai</span>
                </div>
              </div>
            )}
            
            <nav className="sid-nav">
              <ul className="sid-menu">
                {menuItems.map((item, index) => {
                  const IconComponent = item.icon;
                  const isActive = activeItem === item.name;
                  
                  return (
                    <motion.li 
                      key={item.name}
                      className="sid-menu-item"
                      variants={itemVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      custom={index}
                      whileHover={{ 
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <a 
                        href={item.path} 
                        className={`sid-menu-link ${isActive ? 'sid-menu-link-active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleItemClick(item.name);
                          navigate(item.path);
                        }}
                      >
                        <div className="sid-menu-icon-wrapper">
                          <IconComponent 
                            size={20} 
                            className="sid-menu-icon" 
                          />
                        </div>
                        <span className="sid-menu-text">{item.name}</span>
                        {isActive && (
                          <motion.div 
                            className="sid-active-indicator"
                            layoutId="activeIndicator"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            
            <motion.div 
              className="sid-footer"
              variants={itemVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <button className="sid-logout-btn">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;