import React, { useState } from 'react';
import { Calendar, Clock, ExternalLink } from 'lucide-react';

export default function LiveLecture() {
  const [lecActiveTab, setLecActiveTab] = useState('today');

  const lecTodayClasses = [
    {
      lecId: 1,
      lecTitle: 'Advanced Organic Chemistry',
      lecTime: '12:00 PM',
      lecStatus: 'live',
      lecType: 'ongoing'
    },
    {
      lecId: 2,
      lecTitle: 'Advanced Inorganic Chemistry',
      lecTime: '1:00 PM',
      lecStatus: 'upcoming',
      lecType: 'today'
    }
  ];

  const lecUpcomingClasses = [
    {
      lecId: 3,
      lecTitle: 'Advanced Organic Chemistry',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    },
    {
      lecId: 4,
      lecTitle: 'Advanced Organic Chemistry',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    },
    {
      lecId: 5,
      lecTitle: 'Advanced Inorganic Chemistry',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    },
    {
      lecId: 6,
      lecTitle: 'Advanced Organic Chemistry',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    }
  ];

  const lecWeeklyClasses = [
    {
      lecId: 7,
      lecTitle: 'Physics test',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    },
    {
      lecId: 8,
      lecTitle: 'Oeganic chemistry chapter 12',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    },
    {
      lecId: 9,
      lecTitle: 'Advanced Inorganic Chemistry',
      lecTime: '1:00 PM',
      lecDate: '16-july-2025'
    }
  ];

  const lecHandleJoinNow = (lecClassTitle) => {
    alert(`Joining ${lecClassTitle}...`);
    // Redirect logic can be added here
  };

  return (
    <div className="lecMainContainer min-h-screen bg-gray-50">
    

      {/* Main Content */}
      <div className="lecContentWrapper max-w-7xl mx-auto px-1 py-6 sm:px-6 lg:px-8">
        <div className="lecCard bg-white rounded-lg shadow-md overflow-hidden">
          {/* Tab Navigation */}
          <div className="lecTabNavigation bg-gradient-to-r from-green-400 to-green-500">
            <div className="lecTabsContainer flex">
              <button
                onClick={() => setLecActiveTab('today')}
                className={`lecTabBtn flex-1 px-4 py-4 text-sm sm:text-base font-medium transition-all ${
                  lecActiveTab === 'today'
                    ? 'bg-white text-green-600 shadow-md'
                    : 'text-white hover:bg-green-600'
                }`}
              >
                Today's Lectures
              </button>
              <button
                onClick={() => setLecActiveTab('upcoming')}
                className={`lecTabBtn flex-1 px-4 py-4 text-sm sm:text-base font-medium transition-all ${
                  lecActiveTab === 'upcoming'
                    ? 'bg-white text-green-600 shadow-md'
                    : 'text-white hover:bg-green-600'
                }`}
              >
                Upcoming Lectures
              </button>
              <button
                onClick={() => setLecActiveTab('weekly')}
                className={`lecTabBtn flex-1 px-4 py-4 text-sm sm:text-base font-medium transition-all ${
                  lecActiveTab === 'weekly'
                    ? 'bg-white text-green-600 shadow-md'
                    : 'text-white hover:bg-green-600'
                }`}
              >
                All/Weekly View
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="lecTabContent p-6 sm:p-8">
            {/* Today's Classes Tab */}
            {lecActiveTab === 'today' && (
              <div className="lecTodayContent">
                <h2 className="lecSectionTitle text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Today's Classes</h2>

                {/* Ongoing Class */}
                <div className="lecOngoingSection mb-8">
                  <h3 className="lecSubsectionTitle text-xl sm:text-2xl font-bold text-gray-800 mb-4">Ongoing Class</h3>
                  {lecTodayClasses
                    .filter(cls => cls.lecType === 'ongoing')
                    .map(cls => (
                      <div key={cls.lecId} className="lecClassCard bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg">
                        <div className="lecClassHeader flex items-center mb-2">
                          <span className="lecLiveBadge inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                            <span className="lecLiveDot w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                            Live
                          </span>
                        </div>
                        <h4 className="lecClassTitle text-lg sm:text-xl font-bold text-gray-800 mb-3">{cls.lecTitle}</h4>
                        <div className="lecClassTime flex items-center text-green-600 font-medium mb-4">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{cls.lecTime}</span>
                        </div>
                        <button
                          onClick={() => lecHandleJoinNow(cls.lecTitle)}
                          className="lecJoinBtn bg-gradient-to-r from-green-400 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-500 hover:to-green-600 transition-all flex items-center justify-center space-x-2 w-full sm:w-auto"
                        >
                          <span>Join Now</span>
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </div>

                {/* Today's Upcoming Classes */}
                <div className="lecTodayUpcomingSection">
                  <h3 className="lecSubsectionTitle text-xl sm:text-2xl font-bold text-gray-800 mb-4">Today Class</h3>
                  <div className="lecClassList space-y-4">
                    {lecTodayClasses
                      .filter(cls => cls.lecType === 'today')
                      .map(cls => (
                        <div key={cls.lecId} className="lecClassCard bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-green-400 hover:shadow-md transition-all">
                          <h4 className="lecClassTitle text-lg sm:text-xl font-bold text-gray-800 mb-3">{cls.lecTitle}</h4>
                          <div className="lecClassTime flex items-center text-green-600 font-medium mb-4">
                            <Clock className="w-4 h-4 mr-2" />
                            <span>{cls.lecTime}</span>
                          </div>
                          <button
                            onClick={() => lecHandleJoinNow(cls.lecTitle)}
                            className="lecJoinBtn bg-gradient-to-r from-green-400 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-500 hover:to-green-600 transition-all flex items-center justify-center space-x-2 w-full sm:w-auto"
                          >
                            <span>Join Now</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <div className="lecNavigationArrows flex justify-center items-center space-x-4 mt-8">
                  <button className="lecNavBtn bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="lecNavBtn bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Upcoming Schedule Tab */}
            {lecActiveTab === 'upcoming' && (
              <div className="lecUpcomingContent">
                <h2 className="lecSectionTitle text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Upcoming Schedule</h2>
                <div className="lecClassList space-y-4">
                  {lecUpcomingClasses.map(cls => (
                    <div key={cls.lecId} className="lecClassCard bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-green-400 hover:shadow-md transition-all">
                      <h4 className="lecClassTitle text-lg sm:text-xl font-bold text-gray-800 mb-3">{cls.lecTitle}</h4>
                      <div className="lecClassMeta space-y-2">
                        <div className="lecClassTime flex items-center text-green-600 font-medium">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{cls.lecTime}</span>
                        </div>
                        <div className="lecClassDate flex items-center text-green-600 font-medium">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Date: {cls.lecDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="lecNavigationArrows flex justify-center items-center space-x-4 mt-8">
                  <button className="lecNavBtn bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="lecNavBtn bg-gray-800 text-white p-3 rounded-lg hover:bg-gray-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Weekly Classes Tab */}
            {lecActiveTab === 'weekly' && (
              <div className="lecWeeklyContent">
                <h2 className="lecSectionTitle text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Weekly classes</h2>
                <div className="lecClassList space-y-4">
                  {lecWeeklyClasses.map(cls => (
                    <div key={cls.lecId} className="lecClassCard bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-green-400 hover:shadow-md transition-all">
                      <h4 className="lecClassTitle text-lg sm:text-xl font-bold text-gray-800 mb-3">{cls.lecTitle}</h4>
                      <div className="lecClassMeta space-y-2">
                        <div className="lecClassTime flex items-center text-green-600 font-medium">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{cls.lecTime}</span>
                        </div>
                        <div className="lecClassDate flex items-center text-green-600 font-medium">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Date: {cls.lecDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 