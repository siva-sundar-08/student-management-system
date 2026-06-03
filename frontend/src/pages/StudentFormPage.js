import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { departmentService } from '../services/departmentService';
import { getApiErrorMessage } from '../services/getApiErrorMessage';
import { studentService } from '../services/studentService';

const defaultForm = {
  name: '',
  email: '',
  courseId: '',
  departmentId: '',
};

function StudentFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState(defaultForm);
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFormData = async () => {
      try {
        const [courseResponse, departmentResponse] = await Promise.all([
          courseService.getAll(),
          departmentService.getAll(),
        ]);

        setCourses(courseResponse.data);
        setDepartments(departmentResponse.data);

      if (isEditMode) {
        const studentResponse = await studentService.getById(id);
          const student = studentResponse.data;
          setFormData({
            name: student.name,
            email: student.email,
            courseId: String(student.courseId),
            departmentId: String(student.departmentId),
          });
        }
      } catch (apiError) {
        setError(getApiErrorMessage(apiError, 'Failed to load form data.'));
      } finally {
        setLoading(false);
      }
    };

    loadFormData();
  }, [id, isEditMode]);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const payload = {
        ...formData,
        courseId: Number(formData.courseId),
        departmentId: Number(formData.departmentId),
      };

      if (isEditMode) {
        await studentService.update(id, payload);
      } else {
        await studentService.create(payload);
      }

      navigate('/students');
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to save student.'));
    }
  };

  if (loading) {
    return <div className="alert alert-info">Loading student form...</div>;
  }

  return (
    <div className="content-card card form-panel mx-auto">
      <div className="card-body p-4">
        <div className="page-header mb-4">
          <div>
            <h2 className="h4 mb-1">{isEditMode ? 'Edit Student' : 'Add Student'}</h2>
            <p className="text-muted mb-0">Assign a course and department to each student record.</p>
          </div>
          <Link to="/students" className="btn btn-outline-secondary">
            Back to List
          </Link>
        </div>

        {error ? <div className="alert alert-danger">{error}</div> : null}

        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Course</label>
            <select
              className="form-select"
              name="courseId"
              value={formData.courseId}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.courseName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Department</label>
            <select
              className="form-select"
              name="departmentId"
              value={formData.departmentId}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.departmentName}
                </option>
              ))}
            </select>
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {isEditMode ? 'Update Student' : 'Create Student'}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => setFormData(defaultForm)}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentFormPage;
