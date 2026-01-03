import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    tenantName: '',
    subdomain: '',
    adminEmail: '',
    adminFullName: '',
    password: '',
    confirmPassword: '',
    terms: false
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }

    if (!form.terms) {
      return setError('You must accept Terms & Conditions');
    }

    setLoading(true);

    try {
      await api.post('/auth/register-tenant', {
        tenantName: form.tenantName,
        subdomain: form.subdomain,
        adminEmail: form.adminEmail,
        adminPassword: form.password,
        adminFullName: form.adminFullName
      });

      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);

    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Register Tenant</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="tenantName"
          placeholder="Organization Name"
          required
          onChange={handleChange}
        /><br /><br />

        <input
          name="subdomain"
          placeholder="Subdomain"
          required
          onChange={handleChange}
        />
        <small>{form.subdomain && `${form.subdomain}.yourapp.com`}</small>
        <br /><br />

        <input
          name="adminEmail"
          type="email"
          placeholder="Admin Email"
          required
          onChange={handleChange}
        /><br /><br />

        <input
          name="adminFullName"
          placeholder="Admin Full Name"
          required
          onChange={handleChange}
        /><br /><br />

        <div style={{ position: 'relative' }}>
  <input
    name="password"
    type={showPassword ? 'text' : 'password'}
    placeholder="Password"
    required
    onChange={handleChange}
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: 'absolute',
      right: 8,
      top: 6,
      background: 'transparent',
      border: 'none'
    }}
  >
    {showPassword ? 'Hide' : 'Show'}
  </button>
</div>
<br />
<div style={{ position: 'relative' }}>
  <input
    name="confirmPassword"
    type={showConfirmPassword ? 'text' : 'password'}
    placeholder="Confirm Password"
    required
    onChange={handleChange}
  />
  <button
    type="button"
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    style={{
      position: 'absolute',
      right: 8,
      top: 6,
      background: 'transparent',
      border: 'none'
    }}
  >
    {showConfirmPassword ? 'Hide' : 'Show'}
  </button>
</div>
<br />



       

        <label>
          <input
            type="checkbox"
            name="terms"
            onChange={handleChange}
          /> I agree to Terms & Conditions
        </label>
        <br /><br />

        <button disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
