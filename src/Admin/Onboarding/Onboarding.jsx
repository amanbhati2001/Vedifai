import React, { useState } from 'react';
import { Search, MessageSquare, Bell, ChevronDown, X, Check, AlertCircle } from 'lucide-react';

const InstructorOnboarding = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    status: 'all',
    department: 'all',
    date: 'all'
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [filterDropdown, setFilterDropdown] = useState({ status: false, department: false, date: false });

  const instructors = [
    { id: 1, name: 'Ethan Harper', department: 'Computer Science', status: 'Pending', date: '2024-07-26', progress: [100, 100, 100, 100], step: 4 },
    { id: 2, name: 'Olivia Bennett', department: 'Mathematics', status: 'Approved', date: '2024-07-25', progress: [100, 100, 100, 100], step: 4 },
    { id: 3, name: 'Noah Carter', department: 'Physics', status: 'Pending', date: '2024-07-24', progress: [100, 100, 100, 100], step: 4 },
    { id: 4, name: 'Emma Wilson', department: 'Chemistry', status: 'Approved', date: '2024-07-23', progress: [100, 100, 80, 0], step: 3 },
    { id: 5, name: 'Liam Johnson', department: 'Biology', status: 'Pending', date: '2024-07-22', progress: [100, 60, 0, 0], step: 2 },
  ];

  const steps = [
    { id: 1, name: 'Document Verification', progress: 25 },
    { id: 2, name: 'Ethics Test', progress: 50 },
    { id: 3, name: 'Training Module', progress: 75 },
    { id: 4, name: 'Final Approval', progress: 100 }
  ];

  const departments = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];
  const statuses = ['All', 'Pending', 'Approved', 'Rejected'];

  const handleFilterChange = (type, value) => {
    setSelectedFilters(prev => ({ ...prev, [type]: value.toLowerCase() }));
    setFilterDropdown({ status: false, department: false, date: false });
  };

  const filteredInstructors = instructors.filter(inst => {
    const matchStatus = selectedFilters.status === 'all' || inst.status.toLowerCase() === selectedFilters.status;
    const matchDept = selectedFilters.department === 'all' || inst.department.toLowerCase() === selectedFilters.department.toLowerCase();
    return matchStatus && matchDept;
  });

  const openModal = (instructor) => {
    setSelectedInstructor(instructor);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Instructor Onboarding</h1>
          <p className="text-gray-600">Manage the onboarding process for new instructors.</p>
        </div>

        {/* Onboarding Status Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-700 mb-6">Onboarding Status</h2>
          
          {steps.map((step, index) => (
            <div key={step.id} className="mb-6 last:mb-0 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-600">Step {step.id} of 4</span>
              </div>
              <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${step.progress}%` }}
                />
              </div>
              <span className="text-sm text-gray-500 mt-1 block">{step.name}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          {['status', 'department', 'date'].map((filterType) => (
            <div key={filterType} className="relative">
              <button
                onClick={() => setFilterDropdown(prev => ({ ...prev, [filterType]: !prev[filterType] }))}
                className="px-5 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105 capitalize"
              >
                {filterType}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${filterDropdown[filterType] ? 'rotate-180' : ''}`} />
              </button>
              
              {filterDropdown[filterType] && (
                <div className="absolute top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-[160px] z-50 animate-scale-in">
                  {(filterType === 'status' ? statuses : filterType === 'department' ? departments : ['All', 'Recent', 'Oldest']).map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange(filterType, option)}
                      className="w-full px-4 py-2 text-left hover:bg-green-50 transition-colors duration-200 text-gray-700"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Instructors Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-50 to-blue-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInstructors.map((instructor, index) => (
                  <tr 
                    key={instructor.id} 
                    className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200 animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4 text-gray-700 font-medium">{instructor.name}</td>
                    <td className="px-6 py-4 text-gray-600">{instructor.department}</td>
                    <td className="px-6 py-4">
                      <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                        instructor.status === 'Approved' 
                          ? 'bg-green-500 text-white' 
                          : instructor.status === 'Pending'
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}>
                        {instructor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{instructor.date}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openModal(instructor)}
                        className="text-green-600 hover:text-green-700 font-semibold transition-colors duration-200"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      {modalOpen && selectedInstructor && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-[99999] p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <h3 className="text-2xl font-bold text-gray-800">Instructor Details</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Name</label>
                  <p className="text-lg text-gray-800 mt-1">{selectedInstructor.name}</p>
                </div>
                <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Department</label>
                  <p className="text-lg text-gray-800 mt-1">{selectedInstructor.department}</p>
                </div>
                <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</label>
                  <p className="text-lg mt-1">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                      selectedInstructor.status === 'Approved' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-red-500 text-white'
                    }`}>
                      {selectedInstructor.status}
                    </span>
                  </p>
                </div>
                <div className="animate-fade-in" style={{ animationDelay: '250ms' }}>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Date</label>
                  <p className="text-lg text-gray-800 mt-1">{selectedInstructor.date}</p>
                </div>
              </div>

              <div className="mb-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
                <h4 className="text-lg font-bold text-gray-700 mb-4">Onboarding Progress</h4>
                {steps.map((step, index) => (
                  <div key={step.id} className="mb-4 last:mb-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-600 flex items-center gap-2">
                        {selectedInstructor.progress[index] === 100 && (
                          <Check className="w-4 h-4 text-green-500" />
                        )}
                        {step.name}
                      </span>
                      <span className="text-sm text-gray-500">{selectedInstructor.progress[index]}%</span>
                    </div>
                    <div className="relative h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${selectedInstructor.progress[index]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
                  Approve
                </button>
                <button className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default InstructorOnboarding;