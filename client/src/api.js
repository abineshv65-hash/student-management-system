// All calls to the backend live here, so components stay simple
async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || (body.errors || []).join(', ') || 'Request failed');
  return body;
}

export const getStudents = (search = '') => request(`/students?search=${encodeURIComponent(search)}`);
export const createStudent = (s) => request('/students', { method: 'POST', body: JSON.stringify(s) });
export const updateStudent = (id, s) => request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(s) });
export const deleteStudent = (id) => request(`/students/${id}`, { method: 'DELETE' });
