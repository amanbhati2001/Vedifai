import { useState } from "react";
import { GraduationCap, School, Building2, Landmark, Globe, X } from "lucide-react";

const levels = [
  {
    title: "Free Teacher",
    duration: "Start",
    icon: <GraduationCap size={32} />,
    color: "bg-gray-100",
  },
  {
    title: "Level 1 - Local Teacher",
    duration: "2 Years",
    icon: <School size={32} />,
    color: "bg-blue-100",
  },
  {
    title: "District Teacher",
    duration: "2 Years",
    icon: <Building2 size={32} />,
    color: "bg-green-100",
  },
  {
    title: "State Teacher",
    duration: "2 Years",
    icon: <Landmark size={32} />,
    color: "bg-purple-100",
  },
  {
    title: "Central Teacher",
    duration: "2 Years",
    icon: <Landmark size={32} />,
    color: "bg-orange-100",
  },
  {
    title: "National Teacher",
    duration: "2 Years",
    icon: <Globe size={32} />,
    color: "bg-red-100",
  },
];

export default function TeacherGrowth() {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleViewDetails = (level) => {
    setSelectedLevel(level);
  };

  const handleCloseDetails = () => {
    setSelectedLevel(null);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-10 relative">
      {/* Cross Button for Navigation (Always Visible) */}
      <button
        onClick={() => window.history.back()}
        className="fixed top-6 right-6 z-50 p-3 bg-[#8BC34A] text-white rounded-full hover:bg-[#7CB342] transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
        aria-label="Go back"
      >
        <X size={24} />
      </button>

      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Teacher Growth Path
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {levels.map((level, index) => (
          <div
            key={index}
            className={`${level.color} rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-gray-200 hover:border-[#8BC34A]/30`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                {level.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{level.title}</h3>
            </div>

            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-1">
                Duration: <span className="font-medium text-gray-800">{level.duration}</span>
              </p>
              <p className="text-gray-500 text-xs">
                Complete tasks and milestones to progress to next level
              </p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => handleViewDetails(level)}
                className="flex-1 py-3 rounded-xl bg-[#8BC34A] text-white font-medium hover:bg-[#7CB342] transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
              >
                View Details
              </button>
              <button className="px-4 py-3 rounded-xl border border-[#8BC34A] text-[#8BC34A] font-medium hover:bg-[#8BC34A] hover:text-white transition-all duration-300">
                Progress
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span>{index === 0 ? "0%" : `${(index + 1) * 20}%`}</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#8BC34A] rounded-full transition-all duration-500"
                  style={{ width: `${index === 0 ? "0%" : `${(index + 1) * 20}%`}` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Level Details Modal */}
      {selectedLevel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            {/* Modal Header with Cross Button */}
            <div className="sticky top-0 bg-white border-b p-6 rounded-t-2xl flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border">
                  {selectedLevel.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{selectedLevel.title}</h3>
                  <p className="text-gray-600">Duration: {selectedLevel.duration}</p>
                </div>
              </div>
              <button
                onClick={handleCloseDetails}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                aria-label="Close details"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <h4 className="text-lg font-semibold mb-4 text-gray-800">Requirements</h4>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
                  <span>Complete training modules</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
                  <span>Gain teaching experience</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
                  <span>Pass certification exams</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#8BC34A] rounded-full"></div>
                  <span>Student feedback evaluation</span>
                </li>
              </ul>

              <h4 className="text-lg font-semibold mb-4 text-gray-800">Benefits</h4>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#8BC34A]/10 p-4 rounded-xl">
                  <p className="font-medium text-[#8BC34A]">Higher Salary</p>
                  <p className="text-sm text-gray-600">Increased pay scale</p>
                </div>
                <div className="bg-[#8BC34A]/10 p-4 rounded-xl">
                  <p className="font-medium text-[#8BC34A]">More Resources</p>
                  <p className="text-sm text-gray-600">Access to better tools</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button className="flex-1 py-3 rounded-xl bg-[#8BC34A] text-white font-medium hover:bg-[#7CB342] transition">
                  Start Progress
                </button>
                <button 
                  onClick={handleCloseDetails}
                  className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Info Section */}
      <div className="max-w-6xl mx-auto mt-12">
        <div className="bg-[#8BC34A]/10 border border-[#8BC34A]/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-[#8BC34A] rounded-lg">
              <GraduationCap size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Growth Journey</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Each level represents a milestone in your teaching career. Progress through 
            the levels by completing training modules, gaining experience, and achieving 
            teaching excellence.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-[#8BC34A] text-white text-sm rounded-full">Training</span>
            <span className="px-3 py-1 bg-[#8BC3434A] text-white text-sm rounded-full">Experience</span>
            <span className="px-3 py-1 bg-[#8BC34A] text-white text-sm rounded-full">Certification</span>
            <span className="px-3 py-1 bg-[#8BC34A] text-white text-sm rounded-full">Evaluation</span>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-50 p-3 bg-[#8BC34A] text-white rounded-full hover:bg-[#7CB342] transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
} 