import { useEffect, useState } from 'react';
import { departmentService } from '../services/departmentService';
import { getApiErrorMessage } from '../services/getApiErrorMessage';

const defaultDepartment = {
  departmentName: '',
};

function DepartmentManagementPage() {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState(defaultDepartment);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadDepartments = async () => {
    try {
      const response = await departmentService.getAll();
      setDepartments(response.data);
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to load departments.'));
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const resetForm = () => {
    setFormData(defaultDepartment);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (editingId) {
        await departmentService.update(editingId, formData);
      } else {
        await departmentService.create(formData);
      }

      resetForm();
      await loadDepartments();
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to save department.'));
    }
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm('Delete this department?');
    if (!isConfirmed) {
      return;
    }

    try {
      await departmentService.remove(id);
      await loadDepartments();
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, 'Failed to delete department.'));
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="content-card card h-100">
          <div className="card-body p-4">
            <h2 className="h4 mb-3">{editingId ? 'Edit Department' : 'Add Department'}</h2>
            {error ? <div className="alert alert-danger">{error}</div> : null}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.departmentName}
                  onChange={(event) => setFormData({ departmentName: event.target.value })}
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
                <h2 className="h4 mb-1">Department Management</h2>
                <p className="text-muted mb-0">Manage the departments used in student assignments.</p>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Department Name</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        No departments available.
                      </td>
                    </tr>
                  ) : null}
                  {departments.map((department) => (
                    <tr key={department.id}>
                      <td>{department.id}</td>
                      <td>{department.departmentName}</td>
                      <td className="text-end">
                        <div className="btn-group">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setEditingId(department.id);
                              setFormData({ departmentName: department.departmentName });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(department.id)}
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

export default DepartmentManagementPage;
