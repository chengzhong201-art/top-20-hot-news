import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HomePage from "@/pages/Home/HomePage";
import CoursesPage from "@/pages/Courses/CoursesPage";
import CourseDetailPage from "@/pages/Courses/CourseDetailPage";
import LearningPage from "@/pages/Learning/LearningPage";
import ProgressPage from "@/pages/Progress/ProgressPage";
import CommunityPage from "@/pages/Community/CommunityPage";
import ProfilePage from "@/pages/Profile/ProfilePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses/:lang" element={<CoursesPage />} />
          <Route path="/course/:id" element={<CourseDetailPage />} />
          <Route path="/learning/:type" element={<LearningPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </Router>
  );
}
