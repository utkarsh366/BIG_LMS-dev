import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { FlashMessageProvider } from './utils/useFlashMessage.jsx';
import { useEffect, useState } from 'react';

import PublicLayout from './layouts/PublicLayout';
import PrivateLayout from './layouts/PrivateLayout';
import AdminLayout from './layouts/AdminLayout.jsx';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import Dashboard from './pages/Dashboard';
import ExploreCourse from './pages/ExploreCoursePage';
import MessagePage from './pages/MessagePage';
import LoadingScreen from './components/LoadingScreen';
import CourseDetails from './pages/CourseDetailsPage';
import CourseVideos from './pages/CourseVideosPage.jsx';
import Assignments from './pages/AssignmentsPage.jsx';
import Profile from './pages/ProfilePage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import MyCoursesPage from './pages/MyCoursesPage.jsx';
import AdminDashboardNew from './pages/AdminDashboardNew.jsx';
import AdminCourseTable from './pages/AdminCourseTable.jsx';
import AdminUsersPage from './pages/AdminUsersPage.jsx';
import AdminUserDetails from './pages/AdminUserDetails.jsx';
import AdminAnalyticsDashboard from './pages/AdminAnalyticsDashboard.jsx';

function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timeout);

  }, [location.pathname]);

  return (
    <>
      {loading && <LoadingScreen />}

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Route>

        {/* PRIVATE ROUTES */}
        <Route element={<PrivateLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-courses" element={<MyCoursesPage />} />
          <Route path="/explore-course" element={<ExploreCourse />} />
          <Route path="/course-details/:slug" element={<CourseDetails />} />
          <Route path="/:base/watch/:slug" element={<CourseVideos />} />
          <Route path="/watch/:id" element={<CourseVideos />} /> {/* Added for MyCourses link */}
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/message" element={<MessagePage />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ADMIN ROUTES */}
        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminAnalyticsDashboard />} />
          <Route path="/admin-course-management" element={<AdminDashboardNew />} />
          <Route path="/admin-course-table" element={<AdminCourseTable />} />
          <Route path="/admin-users" element={<AdminUsersPage />} />
          <Route path="/admin-user-details/:userId" element={<AdminUserDetails />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FlashMessageProvider>
        <AppContent />
      </FlashMessageProvider>
    </BrowserRouter>
  );
}
