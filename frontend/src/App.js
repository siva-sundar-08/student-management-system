import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import DashboardLayout from './components/DashboardLayout';
import CourseManagementPage from './pages/CourseManagementPage';
import DepartmentManagementPage from './pages/DepartmentManagementPage';
import StudentFormPage from './pages/StudentFormPage';
import StudentListPage from './pages/StudentListPage';

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/students" replace />} />
          <Route path="students" element={<StudentListPage />} />
          <Route path="students/new" element={<StudentFormPage />} />
          <Route path="students/:id/edit" element={<StudentFormPage />} />
          <Route path="courses" element={<CourseManagementPage />} />
          <Route path="departments" element={<DepartmentManagementPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
