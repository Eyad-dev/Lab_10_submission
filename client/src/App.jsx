import { useEffect, useState, useCallback } from 'react';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

const EMPTY_FORM = {
  Title: '',
  Description: '',
  Instructor_name: '',
  Price: '',
  Category: '',
};

export default function App() {
  const [health, setHealth] = useState({ status: 'checking', db: 'checking' });
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchHealth = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setHealth({ status: data.status || 'ok', db: data.db || 'unknown' });
    } catch {
      setHealth({ status: 'unreachable', db: 'disconnected' });
    }
  }, []);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/courses`);
      if (!res.ok) throw new Error(`Failed to fetch courses (HTTP ${res.status})`);
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
    fetchCourses();
  }, [fetchHealth, fetchCourses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.Title.trim()) return;
    setError('');
    try {
      const payload = {
        ...form,
        Title: form.Title.trim(),
        Price: Number(form.Price) || 0,
      };
      const res = await fetch(`${API_URL}/api/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Failed to add course (HTTP ${res.status})`);
      setForm(EMPTY_FORM);
      await fetchCourses();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/courses/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Failed to delete course (HTTP ${res.status})`);
      await fetchCourses();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Courses Manager</h1>
          <p className="subtitle">CSE343 Web Development &middot; Lab 10 Full-Stack Deployment</p>
          <p className="api-url">API: {API_URL}</p>
        </div>
        <div className="badges">
          <span className={`badge ${health.status === 'ok' ? 'ok' : 'down'}`}>
            API: {health.status}
          </span>
          <span className={`badge ${health.db === 'connected' ? 'ok' : 'down'}`}>
            MongoDB: {health.db}
          </span>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => {
              fetchHealth();
              fetchCourses();
            }}
          >
            Refresh
          </button>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main className="grid">
        <section className="card">
          <h2>Add a Course</h2>
          <form onSubmit={handleSubmit} className="form">
            <label>
              Title *
              <input
                name="Title"
                value={form.Title}
                onChange={handleChange}
                placeholder="e.g. Docker & Cloud Deployment"
                required
              />
            </label>
            <label>
              Description
              <textarea
                name="Description"
                value={form.Description}
                onChange={handleChange}
                placeholder="Short course overview"
                rows={3}
              />
            </label>
            <label>
              Instructor Name
              <input
                name="Instructor_name"
                value={form.Instructor_name}
                onChange={handleChange}
                placeholder="e.g. Dr. Ahmed"
              />
            </label>
            <div className="row">
              <label>
                Price ($)
                <input
                  name="Price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.Price}
                  onChange={handleChange}
                  placeholder="0"
                />
              </label>
              <label>
                Category
                <input
                  name="Category"
                  value={form.Category}
                  onChange={handleChange}
                  placeholder="e.g. DevOps"
                />
              </label>
            </div>
            <button type="submit" className="btn-primary">
              Add Course
            </button>
          </form>
        </section>

        <section className="card">
          <h2>Courses ({courses.length})</h2>
          {loading ? (
            <p className="muted">Loading courses...</p>
          ) : courses.length === 0 ? (
            <p className="muted">No courses yet. Add one using the form!</p>
          ) : (
            <ul className="course-list">
              {courses.map((course) => (
                <li key={course._id || course.Title} className="course-item">
                  <div className="course-info">
                    <div className="course-top">
                      <h3>{course.Title}</h3>
                      <span className="price">${Number(course.Price || 0).toFixed(2)}</span>
                    </div>
                    {course.Description && <p className="desc">{course.Description}</p>}
                    <div className="meta">
                      {course.Instructor_name && <span>Instructor: {course.Instructor_name}</span>}
                      {course.Category && <span className="tag">{course.Category}</span>}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => handleDelete(course._id || course.Title)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
