import { NavLink, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { courseService } from '../services/courseService';
import { departmentService } from '../services/departmentService';
import { studentService } from '../services/studentService';

const navItems = [
  { to: '/students', label: 'Students' },
  { to: '/students/new', label: 'Add Student' },
  { to: '/courses', label: 'Courses' },
  { to: '/departments', label: 'Departments' },
];

function DashboardLayout() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    departments: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [students, courses, departments] = await Promise.all([
          studentService.getAll(),
          courseService.getAll(),
          departmentService.getAll(),
        ]);

        setStats({
          students: students.data.length,
          courses: courses.data.length,
          departments: departments.data.length,
        });
      } catch (error) {
        setStats({
          students: 0,
          courses: 0,
          departments: 0,
        });
      }
    };

    loadStats();
  }, []);

  return (
    <div className="container py-4">
      <div className="hero-card p-4 p-lg-5 mb-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between gap-4">
          <div>
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="brand-mark">SMS</span>
              <div>
                <h1 className="h3 mb-1">Student Management Dashboard</h1>
                <p className="mb-0 opacity-75">
                  Manage students, courses, and departments from one Bootstrap dashboard.
                </p>
              </div>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `btn ${isActive ? 'btn-light text-primary' : 'btn-outline-light'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="row g-3 align-self-stretch" style={{ minWidth: '280px' }}>
            <div className="col-4">
              <div className="stat-tile p-3 h-100">
                <div className="small text-uppercase opacity-75">Students</div>
                <div className="fs-3 fw-bold">{stats.students}</div>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-tile p-3 h-100">
                <div className="small text-uppercase opacity-75">Courses</div>
                <div className="fs-3 fw-bold">{stats.courses}</div>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-tile p-3 h-100">
                <div className="small text-uppercase opacity-75">Departments</div>
                <div className="fs-3 fw-bold">{stats.departments}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Outlet />
    </div>
  );
}

export default DashboardLayout;
