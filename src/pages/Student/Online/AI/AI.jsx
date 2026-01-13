import React, { useState } from 'react';
import { ArrowLeft, Image, FileText, BarChart3, Code, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AITutor() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [screenHistory, setScreenHistory] = useState(['home']);

  const features = [
    { id: 'image', label: 'Generate image', icon: Image },
    { id: 'summarize', label: 'Summarize text', icon: FileText },
    { id: 'analyze', label: 'Analyze data', icon: BarChart3 },
    { id: 'code', label: 'Code', icon: Code }
  ];

  const handleFeatureClick = (featureId) => {
    setScreenHistory([...screenHistory, featureId]);
    setCurrentScreen(featureId);
  };

  const handleBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      setScreenHistory(newHistory);
      setCurrentScreen(newHistory[newHistory.length - 1]);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const buttonVariants = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden" s>
       

        {/* Main Content */}
        <div className="flex-1 bg-gray-50  relative" style={{ height: 'calc(667px - 96px - 80px)' }}>
          <AnimatePresence mode="wait">
            {currentScreen === 'home' ? (
              <motion.div
                key="home"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col"
              >
                {/* AI Tutor Header */}
                <motion.div 
                  className="bg-white rounded-2xl p-4 mb-6 shadow-sm flex items-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <ArrowLeft className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-green-500 font-semibold text-lg">AI Tutor</span>
                </motion.div>

                {/* Main Question */}
                <motion.h1 
                  className="text-3xl font-bold text-gray-800 mb-8"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  How can I assist you today?
                </motion.h1>

                {/* Feature Buttons */}
                <div className="space-y-4 flex-1">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <motion.button
                        key={feature.id}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        onClick={() => handleFeatureClick(feature.id)}
                        className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center space-x-3 transition-all duration-200"
                      >
                        <Icon className="w-5 h-5" />
                        <span>{feature.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentScreen}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col"
              >
                {/* Back Button */}
                <motion.button
                  onClick={handleBack}
                  className="bg-white rounded-2xl p-4 mb-6 shadow-sm flex items-center w-fit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowLeft className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-green-500 font-semibold text-lg">Back</span>
                </motion.button>

                {/* Feature Content */}
                <div className="flex-1 flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    {(() => {
                      const Icon = features.find(f => f.id === currentScreen)?.icon;
                      return Icon ? <Icon className="w-24 h-24 text-green-500 mb-6" /> : null;
                    })()}
                  </motion.div>
                  <motion.h2 
                    className="text-2xl font-bold text-gray-800 mb-4 capitalize"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {features.find(f => f.id === currentScreen)?.label}
                  </motion.h2>
                  <motion.p 
                    className="text-gray-600 text-center px-6"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    This feature is ready to help you with your tasks. Start by typing your request below.
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Input */}
        <div className="bg-white py-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            
            <div className="flex-1 bg-green-400 rounded-full px-6 py-3 flex items-center">
              <input
                type="text"
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-white placeholder-white placeholder-opacity-80 outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Send className="w-5 h-5 text-white" />
              </motion.button>
            </div>

           
          </div>
        </div>
      </div>
    </div>
  );
}