import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar";
import Dashboard from "./Dashboard/Dashboard";
import CMS from "./Courses/Course";
import LMS from "./Dashboard/New/New";
import "./Admin.css";
import UserManagement from "./User/User";
import AnalyticsReports from "./Analytic/Analytic";
import AdsDashboard from "./Ads/Ads";
import Community from "./Community/Community";
import ScholarshipAdmin from "./Scholarship/Scholarship";
import RevenueManagement from "./Revenue/Revenue";
import Permit from "./Permission/Permit";
import RelationshipManager from "./Relationship/Relationship";
import InstructorOnboarding from "./Onboarding/Onboarding";
import Communication from "../component/Chat/Chat";
import { Link } from "react-router-dom";


function Admin() {
  return (
    <div className="sid-app-container">
      <Sidebar />
      <main className="sid-main-content">
        <div className="sid-content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courseS" element={<CMS />} />
            <Route path="/lms" element={<LMS />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/analytics" element={<AnalyticsReports />} />
            <Route path="/ads" element={<AdsDashboard />} />
            <Route path="/community" element={<Community />} />
            <Route path="/scholarship" element={<ScholarshipAdmin />} />
            <Route path="/revenue" element={<RevenueManagement />} />
            <Route path="/permit" element={<Permit />} />
            <Route path="/relationship-manager" element={<RelationshipManager />} />
            <Route path="/teacher-onboarding" element={<InstructorOnboarding />} />
            <Route path="/communication" element={<Communication />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default Admin;
