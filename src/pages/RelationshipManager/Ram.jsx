import React from 'react';
import { Routes, Route } from "react-router-dom";
import Rmbar from './Sidebar/Sidebar';
import Rmboard from './Dashboard/Rmboard';
import Session from './Session/Session';
import AnnouncementsManagement from './Announcement/Announcement';
import StudentManagement from './Record/Record';
import Assign from './Assign/Assig';
import OnboardingProgress from './Progress/Progress';
import CourseManagement from './Course/Course';
import TopPerformers from './Top/Top';
import ReelsManagement from './Reel/Reeel';
import TeacherOnboarding from './Onboarding/Onboarding';
import Scholarship from './Scholarship/SCholarship';
import Reschedule from './Reschedule/Reschedule';
import Attendance from './Attendance/Attendance';
function Ram() {
  return (
    <div className="sid-app-container">
      <Rmbar />

      <main className="sid-main-content">
        <div className="sid-content-wrapper">
          <Routes>
            <Route path="/" element={<Rmboard />} />
            <Route path="/session" element={<Session />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/scholarship" element={<Scholarship />} />
            <Route path="/reschedule" element={<Reschedule />} />
            <Route path="/teacheronboard" element={<TeacherOnboarding />} />
            <Route path="/reel" element={<ReelsManagement />} />
            <Route path="/performance" element={<TopPerformers />} />
            <Route path="/course" element={<CourseManagement />} />
            <Route path="/onboard" element={<OnboardingProgress />} />
            <Route path="/record" element={<StudentManagement />} />
            <Route path="/assign" element={<Assign />} />
            <Route path="/announcement" element={<AnnouncementsManagement />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default Ram;
