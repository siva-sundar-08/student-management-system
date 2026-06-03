import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { departmentService } from '../services/departmentService';
import { getApiErrorMessage } from '../services/getApiErrorMessage';
import { studentService } from '../services/studentService';

const initialFilters = {
  name: '',
  courseId: '',
  departmentId: '',
};

function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPageData = useCallback(async (appliedFilters = initialFilters) => {
    setLoading(true);
    setError('');

    try {
      const [studentResponse, courseResponse, departmentResponse] = await Promise.all([
        studentService.getAll(appliedFilters),
        courseService.getAll(),
        departmentService.getAll(),
      ]);

      setStudents(studentResponse.data);
      setCourses(courseResponse.data);
      setDepartments(departmentResponse.data);
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to load student data.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPageData(initialFilters);
  }, [loadPageData]);

  const handleFilterChange = ({ target: { name, value } }) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    await loadPageData(filters);
  };

  const handleReset = async () => {
    setFilters(initialFilters);
    await loadPageData(initialFilters);
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm('Delete this student record?');
    if (!isConfirmed) {
      return;
    }

    try {
      await studentService.remove(id);
      await loadPageData(filters);
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to delete student.'));
    }
  };

  return (
    <div className="content-card card">
      <div className="card-body p-4">
        <div className="page-header mb-4">
          <div>
            <h2 className="h4 mb-1">Student List</h2>
            <p className="text-muted mb-0">
              Search by name and filter students by course or department.
            </p>
          </div>
          <Link to="/students/new" className="btn btn-primary">
            Add Student
          </Link>
        </div>

        <form className="row g-3 mb-4" onSubmit={handleSearch}>
          <div className="col-md-4">
            <label className="form-label">Search by Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
              placeholder="Enter student name"
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Course</label>
            <select
              className="form-select"
              name="courseId"
              value={filters.courseId}
              onChange={handleFilterChange}
            >
              <option value="">All Courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.courseName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">Department</label>
            <select
              className="form-select"
              name="departmentId"
              value={filters.departmentId}
              onChange={handleFilterChange}
            >
              <option value="">All Departments</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2 d-flex align-items-end gap-2">
            <button type="submit" className="btn btn-primary w-100">
              Search
            </button>
            <button type="button" className="btn btn-outline-secondary w-100" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {error ? <div className="alert alert-danger">{error}</div> : null}

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Department</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    No students found for the current search.
                  </td>
                </tr>
              ) : null}
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.courseName}</td>
                  <td>{student.departmentName}</td>
                  <td className="text-end">
                    <div className="btn-group">
                      <Link to={`/students/${student.id}/edit`} className="btn btn-sm btn-outline-primary">
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentListPage;
