import { useState } from 'react';
import api from '../api/axios';

export default function TaskForm({ projectId, onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title) return;

    try {
      setLoading(true);
      await api.post(`/projects/${projectId}/tasks`, {
        title,
        status: 'todo'   // ✅ FIXED
      });
      setTitle('');
      onTaskCreated();
    } catch (err) {
      console.error('Failed to create task', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="New task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button disabled={loading}>
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}
