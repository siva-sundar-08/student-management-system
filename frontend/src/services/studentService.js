import api from './api';

export const studentService = {
  getAll: (filters = {}) =>
    api.get('/students', {
      params: {
        ...(filters.name ? { name: filters.name } : {}),
        ...(filters.courseId ? { courseId: filters.courseId } : {}),
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
      },
    }),
  getById: (id) => api.get(`/students/${id}`),
  create: (payload) => api.post('/students', payload),
  update: (id, payload) => api.put(`/students/${id}`, payload),
  remove: (id) => api.delete(`/students/${id}`),
};
