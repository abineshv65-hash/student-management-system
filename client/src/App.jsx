import { useCallback, useEffect, useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import SearchBar from './components/SearchBar';
import { getStudents, createStudent, updateStudent, deleteStudent } from './api';

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const data = await getStudents(query.trim());
      setStudents(data.students);
      setError('');
    } catch (e) {
      setError('Could not load students. Is the server running? (' + e.message + ')');
    } finally {
      setLoading(false);
    }
  }, [query]);

  // Re-fetch when the search text changes (waits 300ms after typing stops)
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  // Returns an error message to the form, or '' on success
  const handleSave = async (data) => {
    try {
      if (data.id) await updateStudent(data.id, data);
      else await createStudent(data);
      setEditing(null);
      await load();
      return '';
    } catch (e) {
      return e.message;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    try {
      await deleteStudent(id);
      if (editing && editing.id === id) setEditing(null);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>React frontend, Express API and MySQL database working together.</p>
      </header>
      <main>
        <StudentForm student={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        <section className="panel">
          <div className="panel-head">
            <h2>Students ({students.length})</h2>
            <SearchBar value={query} onChange={setQuery} />
          </div>
          {error && <p className="banner" role="alert">{error}</p>}
          {loading ? (
            <p className="empty">Loading...</p>
          ) : (
            <StudentList students={students} searching={query.trim() !== ''} onEdit={setEditing} onDelete={handleDelete} />
          )}
        </section>
      </main>
    </div>
  );
}
