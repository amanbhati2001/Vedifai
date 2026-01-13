import React, { useState } from 'react';
import { X, BookOpen, Clock, CheckCircle, ChevronRight, ArrowLeft, ArrowRight, Download, Eye, BarChart3, Award, Target, Calendar } from 'lucide-react';

const StudentQuizApp = () => {
  const [activeTab, setActiveTab] = useState('live');
  const [showInstructions, setShowInstructions] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [agreedToInstructions, setAgreedToInstructions] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [completedQuizData, setCompletedQuizData] = useState(null);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
  const [showResultModal, setShowResultModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);

  // Sample data
  const liveQuizzes = [
    {
      id: 1,
      subject: 'Science',
      icon: '🔬',
      title: 'Electricity Concepts',
      time: 'Today • 10:00 AM - 11:00 AM',
      teacher: 'Mr. Arjun Kumar',
      totalQuestions: 20,
      duration: 30,
      questions: [
        {
          id: 1,
          question: 'What is the value of x in the equation 2x + 5 = 15?',
          options: ['x = 2', 'x = 5', 'x = 10', 'x = 20'],
          correct: 1
        },
        {
          id: 2,
          question: 'Which of the following is a renewable energy source?',
          options: ['Coal', 'Solar', 'Natural Gas', 'Petroleum'],
          correct: 1
        },
        {
          id: 3,
          question: 'What is the capital of France?',
          options: ['London', 'Berlin', 'Paris', 'Madrid'],
          correct: 2
        },
        {
          id: 4,
          question: 'What is 15% of 200?',
          options: ['20', '25', '30', '35'],
          correct: 2
        },
        {
          id: 5,
          question: 'Which planet is known as the Red Planet?',
          options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
          correct: 1
        }
      ]
    },
    {
      id: 2,
      subject: 'Mathematics',
      icon: '📐',
      title: 'Algebraic Equations',
      time: 'Today • 11:30 AM - 12:30 PM',
      teacher: 'Ms. Priya Sharma',
      totalQuestions: 20,
      duration: 30,
      questions: [
        {
          id: 1,
          question: 'What is the value of x in the equation 3x - 7 = 8?',
          options: ['x = 3', 'x = 5', 'x = 7', 'x = 9'],
          correct: 1
        },
        {
          id: 2,
          question: 'What is the square root of 64?',
          options: ['6', '7', '8', '9'],
          correct: 2
        }
      ]
    }
  ];

  const upcomingQuizzes = [
    {
      id: 3,
      subject: 'Mathematics',
      icon: '📐',
      title: 'Algebra Basics',
      date: 'Aug 5, 2025',
      time: '11:00 AM',
      duration: '30 mins'
    },
    {
      id: 4,
      subject: 'Physics',
      icon: '⚡',
      title: 'Mechanics Fundamentals',
      date: 'Aug 10, 2025',
      time: '2:00 PM',
      duration: '45 mins'
    }
  ];

  const completedQuizzes = [
    {
      id: 5,
      subject: 'Mathematics',
      icon: '📐',
      title: 'Algebra Basics',
      attemptDate: 'July 25, 2025',
      score: 8,
      total: 10,
      percentage: 80,
      status: 'Passed',
      timeTaken: '25 mins',
      correctAnswers: 8,
      incorrectAnswers: 2,
      skippedQuestions: 0,
      averageScore: 75,
      rank: 15,
      totalParticipants: 120,
      teacher: 'Ms. Priya Sharma',
      detailedResults: {
        topics: [
          { name: 'Linear Equations', score: 4, total: 5, percentage: 80 },
          { name: 'Quadratic Equations', score: 3, total: 3, percentage: 100 },
          { name: 'Polynomials', score: 1, total: 2, percentage: 50 }
        ],
        questionAnalysis: [
          { question: 'Solve: 2x + 5 = 15', status: 'correct', timeSpent: '45s', yourAnswer: 'x = 5', correctAnswer: 'x = 5' },
          { question: 'Factor: x² - 4', status: 'correct', timeSpent: '30s', yourAnswer: '(x+2)(x-2)', correctAnswer: '(x+2)(x-2)' },
          { question: 'Simplify: (x+2)(x-2)', status: 'incorrect', timeSpent: '60s', yourAnswer: 'x² + 4', correctAnswer: 'x² - 4' }
        ],
        timeAnalysis: [
          { range: '0-30s', questions: 3 },
          { range: '31-60s', questions: 5 },
          { range: '61-90s', questions: 2 }
        ]
      }
    },
    {
      id: 6,
      subject: 'Science',
      icon: '🔬',
      title: 'Electricity Quiz',
      attemptDate: 'July 20, 2025',
      score: 7,
      total: 10,
      percentage: 70,
      status: 'Passed',
      timeTaken: '28 mins',
      correctAnswers: 7,
      incorrectAnswers: 3,
      skippedQuestions: 0,
      averageScore: 65,
      rank: 25,
      totalParticipants: 95,
      teacher: 'Mr. Arjun Kumar',
      detailedResults: {
        topics: [
          { name: 'Current Electricity', score: 3, total: 4, percentage: 75 },
          { name: 'Magnetism', score: 2, total: 3, percentage: 67 },
          { name: 'Electrostatics', score: 2, total: 3, percentage: 67 }
        ],
        questionAnalysis: [
          { question: 'Ohm\'s Law formula', status: 'correct', timeSpent: '25s', yourAnswer: 'V = IR', correctAnswer: 'V = IR' },
          { question: 'Magnetic field direction', status: 'incorrect', timeSpent: '45s', yourAnswer: 'North to South', correctAnswer: 'South to North' },
          { question: 'Coulomb\'s Law', status: 'correct', timeSpent: '35s', yourAnswer: 'F = k(q1q2)/r²', correctAnswer: 'F = k(q1q2)/r²' }
        ]
      }
    }
  ];

  const handleJoinQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setShowInstructions(true);
    setAgreedToInstructions(false);
  };

  const handleStartQuiz = () => {
    if (agreedToInstructions) {
      setShowInstructions(false);
      setQuizStarted(true);
      setCurrentQuestion(0);
      setAnswers({});
      setFlaggedQuestions(new Set());
    }
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    });
  };

  const handleFlagQuestion = (questionId) => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(questionId)) {
      newFlagged.delete(questionId);
    } else {
      newFlagged.add(questionId);
    }
    setFlaggedQuestions(newFlagged);
  };

  const handleSubmitQuiz = () => {
    setShowSubmitConfirm(true);
  };

  const confirmSubmitQuiz = () => {
    let correctAnswers = 0;
    selectedQuiz.questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correctAnswers++;
      }
    });

    const result = {
      timeTaken: 25,
      questionsAttempted: Object.keys(answers).length,
      totalQuestions: selectedQuiz.questions.length,
      correctAnswers: correctAnswers,
      flaggedQuestions: flaggedQuestions.size,
      percentage: Math.round((correctAnswers / selectedQuiz.questions.length) * 100)
    };

    setCompletedQuizData(result);
    setShowSubmitConfirm(false);
    setQuizCompleted(true);
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setShowInstructions(false);
    setSelectedQuiz(null);
    setCurrentQuestion(0);
    setAnswers({});
    setAgreedToInstructions(false);
    setCompletedQuizData(null);
    setFlaggedQuestions(new Set());
  };

  const handleViewResult = (quiz) => {
    setSelectedResult(quiz);
    setShowResultModal(true);
  };

  const handleDownloadReport = () => {
    alert(`Downloading detailed report for ${selectedResult.title}`);
    console.log('Downloading report:', selectedResult);
  };

  // Result Modal Component
  const ResultModal = () => {
    if (!selectedResult) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
        <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-3xl flex justify-between items-center sticky top-0 z-10">
            <div>
              <h2 className="text-2xl font-bold">{selectedResult.title}</h2>
              <p className="text-green-100 text-sm mt-1">{selectedResult.subject} • {selectedResult.attemptDate}</p>
            </div>
            <button
              onClick={() => setShowResultModal(false)}
              className="p-2 hover:bg-green-600 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Overall Score Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 mb-6 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-5xl">{selectedResult.icon}</div>
                <div>
                  <p className="text-gray-600 text-sm font-medium">Overall Score</p>
                  <p className="text-5xl font-bold text-indigo-600">{selectedResult.percentage}%</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {selectedResult.score}/{selectedResult.total} Correct
                  </p>
                </div>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                selectedResult.status === 'Passed' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                <Award size={16} />
                {selectedResult.status}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 text-center">
                <Clock className="text-blue-500 mx-auto mb-2" size={24} />
                <p className="text-gray-600 text-xs font-medium mb-1">Time Taken</p>
                <p className="text-xl font-bold text-blue-600">{selectedResult.timeTaken}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center">
                <CheckCircle className="text-green-500 mx-auto mb-2" size={24} />
                <p className="text-gray-600 text-xs font-medium mb-1">Correct</p>
                <p className="text-xl font-bold text-green-600">{selectedResult.correctAnswers}</p>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-4 text-center">
                <X className="text-red-500 mx-auto mb-2" size={24} />
                <p className="text-gray-600 text-xs font-medium mb-1">Incorrect</p>
                <p className="text-xl font-bold text-red-600">{selectedResult.incorrectAnswers}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center">
                <BarChart3 className="text-purple-500 mx-auto mb-2" size={24} />
                <p className="text-gray-600 text-xs font-medium mb-1">Rank</p>
                <p className="text-xl font-bold text-purple-600">#{selectedResult.rank}</p>
              </div>
            </div>

            {/* Topic-wise Performance */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 size={24} className="text-green-500" />
                Topic-wise Performance
              </h3>
              <div className="space-y-4">
                {selectedResult.detailedResults.topics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{topic.name}</p>
                      <p className="text-sm text-gray-600">
                        {topic.score}/{topic.total} correct
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            topic.percentage >= 80 ? 'bg-green-500' :
                            topic.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${topic.percentage}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-bold min-w-12 ${
                        topic.percentage >= 80 ? 'text-green-600' :
                        topic.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {topic.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Question Analysis */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Target size={24} className="text-blue-500" />
                Question Analysis
              </h3>
              <div className="space-y-3">
                {selectedResult.detailedResults.questionAnalysis.map((q, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 rounded-xl border-2 ${
                    q.status === 'correct' 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-red-200 bg-red-50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        q.status === 'correct' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {q.status === 'correct' ? (
                          <CheckCircle size={16} className="text-white" />
                        ) : (
                          <X size={16} className="text-white" />
                        )}
                      </div>
                      <p className="font-medium text-gray-800">{q.question}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">{q.timeSpent}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        q.status === 'correct' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {q.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Award size={20} className="text-orange-500" />
                  Class Performance
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Your Score:</span>
                    <span className="font-bold text-orange-600">{selectedResult.percentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Score:</span>
                    <span className="font-bold text-gray-700">{selectedResult.averageScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Class Rank:</span>
                    <span className="font-bold text-gray-700">#{selectedResult.rank} of {selectedResult.totalParticipants}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Calendar size={20} className="text-cyan-500" />
                  Attempt Details
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-bold text-gray-700">{selectedResult.attemptDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-bold text-gray-700">{selectedResult.timeTaken}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-bold ${
                      selectedResult.status === 'Passed' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedResult.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDownloadReport}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-3 text-base"
              >
                <Download size={20} />
                Download Detailed Report (PDF)
              </button>
              <button
                onClick={() => setShowResultModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-2xl transition-all text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Quiz Completion Screen
  if (quizCompleted && completedQuizData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4 sm:p-6 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-green-500" size={48} />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Congratulations! 🎉
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              You've completed the quiz successfully
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6">
            <p className="text-gray-700 text-center text-sm sm:text-base">
              Your answers have been submitted. Check your results below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform">
              <Clock className="text-blue-500 mx-auto mb-2" size={32} />
              <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Time Taken</p>
              <p className="text-3xl sm:text-4xl font-bold text-blue-600">{completedQuizData.timeTaken}</p>
              <p className="text-gray-500 text-xs sm:text-sm">minutes</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform">
              <BookOpen className="text-green-500 mx-auto mb-2" size={32} />
              <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Questions Attempted</p>
              <p className="text-3xl sm:text-4xl font-bold text-green-600">
                {completedQuizData.questionsAttempted}/{completedQuizData.totalQuestions}
              </p>
              <p className="text-gray-500 text-xs sm:text-sm">answered</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform">
              <CheckCircle className="text-purple-500 mx-auto mb-2" size={32} />
              <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Correct Answers</p>
              <p className="text-3xl sm:text-4xl font-bold text-purple-600">
                {completedQuizData.correctAnswers}/{completedQuizData.totalQuestions}
              </p>
              <p className="text-gray-500 text-xs sm:text-sm">correct</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform">
              <Eye className="text-orange-500 mx-auto mb-2" size={32} />
              <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Flagged Questions</p>
              <p className="text-3xl sm:text-4xl font-bold text-orange-600">{completedQuizData.flaggedQuestions}</p>
              <p className="text-gray-500 text-xs sm:text-sm">questions flagged</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 mb-6 text-center transform hover:scale-105 transition-transform">
            <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Overall Score</p>
            <p className="text-4xl sm:text-5xl font-bold text-indigo-600">{completedQuizData.percentage}%</p>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              {completedQuizData.percentage >= 70 ? 'Excellent! You passed!' : 'Keep practicing!'}
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={resetQuiz}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Download Report (PDF)
            </button>
            <button
              onClick={resetQuiz}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-2xl transition-all text-sm sm:text-base"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Interface
  if (quizStarted && selectedQuiz) {
    const currentQ = selectedQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / selectedQuiz.questions.length) * 100;
    const isFlagged = flaggedQuestions.has(currentQ.id);

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 shadow-lg sticky top-0 z-10">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <button 
              onClick={resetQuiz} 
              className="p-2 hover:bg-green-600 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
            <h2 className="text-lg sm:text-xl font-bold">{selectedQuiz.title}</h2>
            <div className="flex items-center gap-2">
              <Clock size={20} />
              <span className="text-sm font-medium">30:00</span>
            </div>
          </div>
        </div>

        {/* Quiz Content */}
        <div className="max-w-4xl mx-auto p-4 sm:p-6 py-6">
          <div className="bg-white rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8">
            {/* Progress */}
            <div className="mb-6 sm:mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-600 font-semibold text-sm sm:text-base">
                  Question {currentQuestion + 1} of {selectedQuiz.questions.length}
                </span>
                <span className="text-green-600 font-bold text-sm sm:text-base">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Question */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 relative">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 leading-relaxed flex-1">
                  {currentQ.question}
                </h3>
                <button
                  onClick={() => handleFlagQuestion(currentQ.id)}
                  className={`ml-4 p-2 rounded-xl transition-all ${
                    isFlagged 
                      ? 'bg-red-100 text-red-500' 
                      : 'bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-400'
                  }`}
                >
                  <Eye size={20} />
                </button>
              </div>
              {isFlagged && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 mt-3">
                  <p className="text-red-700 text-sm font-medium flex items-center gap-2">
                    <Eye size={16} />
                    This question is flagged for review
                  </p>
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(currentQ.id, index)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all transform hover:scale-102 ${
                    answers[currentQ.id] === index
                      ? 'border-green-500 bg-green-50 shadow-lg scale-102'
                      : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 mr-3 sm:mr-4 flex items-center justify-center flex-shrink-0 transition-all ${
                        answers[currentQ.id] === index
                          ? 'border-green-500 bg-green-500 shadow-md'
                          : 'border-gray-300'
                      }`}
                    >
                      {answers[currentQ.id] === index && (
                        <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="text-gray-700 text-sm sm:text-base font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="flex-1 px-6 py-3 sm:py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <ArrowLeft size={20} />
                Previous
              </button>
              {currentQuestion < selectedQuiz.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                  className="flex-1 px-6 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 font-semibold transition-all shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  Next
                  <ArrowRight size={20} />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  className="flex-1 px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl hover:from-blue-600 hover:to-blue-700 font-semibold transition-all shadow-lg text-sm sm:text-base"
                >
                  Submit Quiz
                </button>
              )}
            </div>

            {/* Question Navigation Dots */}
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {selectedQuiz.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all ${
                    currentQuestion === index
                      ? 'bg-green-500 text-white shadow-lg scale-110'
                      : answers[selectedQuiz.questions[index].id] !== undefined
                      ? 'bg-green-100 text-green-700 border-2 border-green-300'
                      : flaggedQuestions.has(selectedQuiz.questions[index].id)
                      ? 'bg-red-100 text-red-700 border-2 border-red-300'
                      : 'bg-gray-100 text-gray-600 border-2 border-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submit Confirmation Modal */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl transform animate-scale-in">
              <div className="text-center mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-blue-500" size={36} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                  Submit Quiz?
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  You have attempted <span className="font-bold text-green-600">{Object.keys(answers).length}</span> out of{' '}
                  <span className="font-bold">{selectedQuiz.questions.length}</span> questions.
                </p>
                <p className="text-gray-600 text-sm sm:text-base mt-2">
                  Flagged questions: <span className="font-bold text-orange-600">{flaggedQuestions.size}</span>
                </p>
                <p className="text-gray-600 text-sm sm:text-base mt-2">
                  Are you sure you want to submit?
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowSubmitConfirm(false)}
                  className="flex-1 px-6 py-3 sm:py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 font-semibold transition-all text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmSubmitQuiz}
                  className="flex-1 px-6 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 font-semibold transition-all shadow-lg text-sm sm:text-base"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Instructions Modal
  if (showInstructions && selectedQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4 sm:p-6 flex items-center justify-center overflow-y-auto">
        <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 sm:p-6 rounded-t-3xl flex justify-between items-center">
            <h2 className="text-xl sm:text-2xl font-bold">Instructions</h2>
            <button
              onClick={() => setShowInstructions(false)}
              className="p-2 hover:bg-green-600 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 md:p-8">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6">Quiz Instructions</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Total Questions</p>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600">{selectedQuiz.totalQuestions}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-600 text-xs sm:text-sm mb-2 font-medium">Duration</p>
                <p className="text-2xl sm:text-3xl font-bold text-green-600">{selectedQuiz.duration} min</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 text-xs sm:text-sm font-medium">Attempt Type</p>
                  <p className="text-sm sm:text-base font-bold text-gray-800">One-time, Timed</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 text-xs sm:text-sm font-medium">Navigation</p>
                  <p className="text-sm sm:text-base font-bold text-green-600">Allowed</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 text-xs sm:text-sm font-medium">Auto Submit</p>
                  <p className="text-sm sm:text-base font-bold text-gray-800">Enabled</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 text-xs sm:text-sm font-medium">Switching Tabs</p>
                  <p className="text-sm sm:text-base font-bold text-red-600">Not Allowed</p>
                </div>
              </div>
            </div>

            {/* Checkbox */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-4 sm:p-5 mb-6">
              <label className="flex items-start cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreedToInstructions}
                  onChange={(e) => setAgreedToInstructions(e.target.checked)}
                  className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 border-gray-300 rounded focus:ring-green-500 mt-1 cursor-pointer flex-shrink-0"
                />
                <span className="ml-3 text-gray-700 text-sm sm:text-base group-hover:text-gray-900">
                  I have read and understood the instructions
                </span>
              </label>
            </div>

            {/* Start Button */}
            <button
              onClick={handleStartQuiz}
              disabled={!agreedToInstructions}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all text-base sm:text-lg shadow-lg transform hover:scale-105 disabled:transform-none disabled:shadow-none"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Student Quiz Portal
          </h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="bg-white rounded-3xl p-2 flex gap-2 mb-6 shadow-lg">
          <button
            onClick={() => setActiveTab('live')}
            className={`flex-1 py-3 px-3 sm:px-6 rounded-2xl font-bold transition-all text-sm sm:text-base ${
              activeTab === 'live'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Live
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`flex-1 py-3 px-3 sm:px-6 rounded-2xl font-bold transition-all text-sm sm:text-base ${
              activeTab === 'upcoming'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`flex-1 py-3 px-3 sm:px-6 rounded-2xl font-bold transition-all text-sm sm:text-base ${
              activeTab === 'results'
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Results
          </button>
        </div>

        {/* Live Quizzes */}
        {activeTab === 'live' && (
          <div className="space-y-4 sm:space-y-5">
            {liveQuizzes.map((quiz) => (
              <div key={quiz.id} className="bg-white rounded-3xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all transform hover:scale-102">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="text-4xl sm:text-5xl">{quiz.icon}</div>
                  <div className="flex-1 w-full">
                    <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                      {quiz.subject}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-4">
                      {quiz.time}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm mb-4">
                      👨‍🏫 {quiz.teacher}
                    </p>
                    <button
                      onClick={() => handleJoinQuiz(quiz)}
                      className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 sm:px-8 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base transform hover:scale-105"
                    >
                      JOIN NOW
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upcoming Quizzes */}
        {activeTab === 'upcoming' && (
          <div className="space-y-4 sm:space-y-5">
            {upcomingQuizzes.map((quiz) => (
              <div key={quiz.id} className="bg-white rounded-3xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl sm:text-5xl">{quiz.icon}</div>
                  <div className="flex-1">
                    <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                      {quiz.subject}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        📅 {quiz.date}
                      </span>
                      <span className="flex items-center gap-1">
                        🕐 {quiz.time}
                      </span>
                      <span className="flex items-center gap-1">
                        ⏱️ {quiz.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {activeTab === 'results' && (
          <div className="space-y-4 sm:space-y-5">
            {completedQuizzes.map((quiz) => (
              <div key={quiz.id} className="bg-white rounded-3xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 w-full">
                    <div className="text-4xl sm:text-5xl">{quiz.icon}</div>
                    <div className="flex-1">
                      <span className="inline-block bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                        {quiz.subject}
                      </span>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
                      <p className="text-gray-500 text-xs sm:text-sm mb-3">
                        📅 Attempted on {quiz.attemptDate}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <div className="flex items-center gap-2 bg-green-50 px-3 py-2 rounded-xl">
                          <CheckCircle className="text-green-500" size={18} />
                          <span className="font-bold text-gray-800 text-sm sm:text-base">
                            {quiz.score}/{quiz.total}
                          </span>
                        </div>
                        <span className="bg-green-100 text-green-700 font-bold px-3 py-2 rounded-xl text-xs sm:text-sm">
                          {quiz.percentage}%
                        </span>
                        <span className="bg-green-500 text-white font-bold px-3 py-2 rounded-xl text-xs sm:text-sm">
                          ✓ {quiz.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleViewResult(quiz)}
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg text-sm sm:text-base transform hover:scale-105"
                  >
                    View Result
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Result Modal */}
      {showResultModal && <ResultModal />}
    </div>
  );
};

export default StudentQuizApp;