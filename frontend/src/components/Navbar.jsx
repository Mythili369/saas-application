// // // import { Link, useNavigate } from 'react-router-dom';
// // // import { useAuth } from '../auth/AuthContext';

// // // export default function Navbar() {
// // //   const { user, logout } = useAuth();
// // //   const navigate = useNavigate();

// // //   const handleLogout = () => {
// // //     logout();
// // //     navigate('/login');
// // //   };

// // //   return (
// // //     <nav style={{
// // //       display: 'flex',
// // //       justifyContent: 'space-between',
// // //       padding: '12px 24px',
// // //       background: '#1f2937',
// // //       color: '#fff'
// // //     }}>
// // //       <h3>SaaS App</h3>

// // //       <div style={{ display: 'flex', gap: 20 }}>
// // //         <Link to="/dashboard" style={{ color: '#fff' }}>Dashboard</Link>
// // //         <Link to="/projects" style={{ color: '#fff' }}>Projects</Link>

// // //         {user?.role === 'tenant_admin' && (
// // //           <Link to="/users" style={{ color: '#fff' }}>Users</Link>
// // //         )}

// // //         {user?.role === 'super_admin' && (
// // //           <Link to="/tenants" style={{ color: '#fff' }}>Tenants</Link>
// // //         )}

// // //         <span>{user?.fullName} ({user?.role})</span>
// // //         <button onClick={handleLogout}>Logout</button>
// // //       </div>
// // //     </nav>
// // //   );
// // // }
// // import { useEffect, useState } from 'react';
// // import api from '../api/axios';
// // import Navbar from '../components/Navbar';

// // export default function Tenants() {
// //   const [tenants, setTenants] = useState([]);

// //   useEffect(() => {
// //     loadTenants();
// //   }, []);

// //   const loadTenants = async () => {
// //     try {
// //       const res = await api.get('/tenants');
// //       setTenants(res.data.data.tenants);
// //     } catch (err) {
// //       console.error('Failed to load tenants');
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />
// //       <div style={{ padding: 24 }}>
// //         <h2>Tenants</h2>

// //         {tenants.length === 0 ? (
// //           <p>No tenants found</p>
// //         ) : (
// //           tenants.map(t => (
// //             <div key={t.id} style={{
// //               padding: 12,
// //               marginBottom: 10,
// //               border: '1px solid #e5e7eb',
// //               borderRadius: 8
// //             }}>
// //               <b>{t.name}</b> ({t.subdomain}) – {t.status}
// //             </div>
// //           ))
// //         )}
// //       </div>
// //     </>
// //   );
// // }
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../auth/AuthContext';

// export default function Navbar() {
//   const { logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <nav
//       style={{
//         padding: 16,
//         display: 'flex',
//         gap: 16,
//         alignItems: 'center',
//         borderBottom: '1px solid #e5e7eb',
//       }}
//     >
//       <Link to="/dashboard">Dashboard</Link>
//       <Link to="/projects">Projects</Link>
//       <Link to="/users">Users</Link>
//       <Link to="/tenants">Tenants</Link>

//       <button
//         onClick={handleLogout}
//         style={{
//           marginLeft: 'auto',
//           padding: '6px 12px',
//           cursor: 'pointer',
//         }}
//       >
//         Logout
//       </button>
//     </nav>
//   );
// }
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'tenant_admin';

  return (
    <nav
      style={{
        padding: 16,
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        borderBottom: '1px solid #e5e7eb',
      }}
    >
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/projects">Projects</Link>

      {/* ADMIN ONLY */}
      {isAdmin && <Link to="/users">Users</Link>}
      {isAdmin && <Link to="/tenants">Tenants</Link>}

      <button
        onClick={handleLogout}
        style={{
          marginLeft: 'auto',
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        Logout
      </button>
    </nav>
  );
}
