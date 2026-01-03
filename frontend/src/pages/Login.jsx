import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    tenantSubdomain: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', form);
    //   login(res.data.data.token, res.data.data.user);
      login(res.data.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="tenantSubdomain"
          placeholder="Tenant Subdomain"
          onChange={handleChange}
          required
        /><br /><br />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        /><br /><br /> 

        <div style={{ position: 'relative' }}>
  <input
    name="password"
    type={showPassword ? 'text' : 'password'}
    placeholder="Password"
    onChange={handleChange}
    required
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: 'absolute',
      right: 8,
      top: 6,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer'
    }}
  >
    {showPassword ? '🙈' : '👁️'}
  </button>
</div>
<br />


        <button disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p>
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </div> 
  );
}
