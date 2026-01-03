import { useState } from 'react';
import api from '../api/axios';

export default function UserModal({ user, onClose, onSaved }) {
  const isEdit = Boolean(user);

  const [form, setForm] = useState({
    email: user?.email || '',
    full_name: user?.full_name || '',
    password: '',
    role: user?.role || 'user',
    is_active: user?.is_active ?? true,
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await api.put(`/users/${user.id}`, form);
      } else {
        await api.post('/users', form);
      }
      onSaved();
      onClose();
    } catch {
      alert('Failed to save user');
    }
  };

  return (
    <div style={{ background: '#0008', position: 'fixed', inset: 0 }}>
      <form
        onSubmit={submit}
        style={{ background: '#fff', padding: 20, width: 400, margin: '100px auto' }}
      >
        <h3>{isEdit ? 'Edit User' : 'Add User'}</h3>

        <input
          placeholder="Full Name"
          required
          value={form.full_name}
          onChange={e => setForm({ ...form, full_name: e.target.value })}
        />

        <input
          placeholder="Email"
          type="email"
          required
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        {!isEdit && (
          <input
            placeholder="Password"
            type="password"
            required
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        )}

        <select
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="tenant_admin">Tenant Admin</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={e => setForm({ ...form, is_active: e.target.checked })}
          />
          Active
        </label>

        <div style={{ marginTop: 20 }}>
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
