import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import UserModal from '../components/UserModal';
import { useAuth } from '../auth/AuthContext';

export default function Users() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    if (user?.role === 'tenant_admin') {
      loadUsers();
    }
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data.data.users || []);
    } catch {
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete user?')) return;
    await api.delete(`/users/${id}`);
    loadUsers();
  };

  const filteredUsers = users.filter(u =>
    (u.full_name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())) &&
    (!roleFilter || u.role === roleFilter)
  );

  if (user?.role !== 'tenant_admin') {
    return <p style={{ padding: 40 }}>Access denied</p>;
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: 40 }}>
        <h2>Users</h2>

        <button onClick={() => setShowModal(true)}>Add User</button>

        <div style={{ margin: '20px 0' }}>
          <input
            placeholder="Search name or email"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select onChange={e => setRoleFilter(e.target.value)}>
            <option value="">All Roles</option>
            <option value="tenant_admin">Tenant Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table border="1" cellPadding="10" width="100%">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id}>
                  <td>{u.full_name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span>{u.role}</span>
                  </td>
                  <td>{u.is_active ? 'Active' : 'Inactive'}</td>
                  <td>{new Date(u.created_at).toLocaleDateString()}</td>
                  <td>
                    <button onClick={() => {
                      setEditingUser(u);
                      setShowModal(true);
                    }}>
                      Edit
                    </button>
                    <button onClick={() => deleteUser(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {showModal && (
          <UserModal
            user={editingUser}
            onClose={() => {
              setShowModal(false);
              setEditingUser(null);
            }}
            onSaved={loadUsers}
          />
        )}
      </div>
    </>
  );
}
