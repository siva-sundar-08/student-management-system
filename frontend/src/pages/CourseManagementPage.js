import { useEffect, useState } from 'react';
import { courseService } from '../services/courseService';
import { getApiErrorMessage } from '../services/getApiErrorMessage';

const defaultCourse = {
  courseName: '',
};

function CourseManagementPage() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState(defaultCourse);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadCourses = async () => {
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to load courses.'));
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const resetForm = () => {
    setFormData(defaultCourse);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (editingId) {
        await courseService.update(editingId, formData);
      } else {
        await courseService.create(formData);
      }

      resetForm();
      await loadCourses();
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to save course.'));
    }
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm('Delete this course?');
    if (!isConfirmed) {
      return;
    }

    try {
      await courseService.remove(id);
      await loadCourses();
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to delete course.'));
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="content-card card h-100">
          <div className="card-body p-4">
            <h2 className="h4 mb-3">{editingId ? 'Edit Course' : 'Add Course'}</h2>
            {error ? <div className="alert alert-danger">{error}</div> : null}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.courseName}
                  onChange={(event) => setFormData({ courseName: event.target.value })}
                  required
                />
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'}
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="content-card card h-100">
          <div className="card-body p-4">
            <div className="page-header mb-3">
              <div>
                <h2 className="h4 mb-1">Course Management</h2>
                <p className="text-muted mb-0">Create and maintain the available course catalog.</p>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Course Name</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        No courses available.
                      </td>
                    </tr>
                  ) : null}
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <td>{course.id}</td>
                      <td>{course.courseName}</td>
                      <td className="text-end">
                        <div className="btn-group">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setEditingId(course.id);
                              setFormData({ courseName: course.courseName });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(course.id)}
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
      </div>
    </div>
  );
}

export default CourseManagementPage;
