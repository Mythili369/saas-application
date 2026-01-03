// // import { useEffect, useState } from 'react';
// // import api from '../api/axios';
// // import { useAuth } from '../auth/AuthContext';

// // export default function Dashboard() {
// //   const { user, logout } = useAuth();
// //   const [projects, setProjects] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState('');

// //   useEffect(() => {
// //     const loadDashboard = async () => {
// //       try {
// //         // Fetch projects
// //         const projectsRes = await api.get('/projects');
// //         setProjects(projectsRes.data.data.projects);
// //       } catch (err) {
// //         console.error(err);
// //         setError('Failed to load dashboard data');
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadDashboard();
// //   }, []);

// //   if (loading) return <p style={{ padding: 40 }}>Loading dashboard...</p>;
// //   if (error) return <p style={{ color: 'red', padding: 40 }}>{error}</p>;

// //   return (
// //     <div style={{ padding: 40 }}>
// //       <h2>Dashboard</h2>

// //       <p>
// //         <strong>User:</strong> {user?.fullName} ({user?.role})
// //       </p>

// //       <p>
// //         <strong>Tenant:</strong> {user?.tenant?.name}
// //       </p>

// //       <hr />

// //       <h3>Projects</h3>

// //       {projects.length === 0 ? (
// //         <p>No projects found</p>
// //       ) : (
// //         <ul>
// //           {projects.map((project) => (
// //             <li key={project.id}>
// //               <strong>{project.name}</strong> — {project.status}
// //             </li>
// //           ))}
// //         </ul>
// //       )}

// //       <br />

// //       <button onClick={logout}>Logout</button>
// //     </div>
// //   );
// // }
// // import Navbar from '../components/Navbar';

// // export default function Dashboard() {
// //   return (
// //     <>
// //       <Navbar />
// //       <div style={{ padding: 40 }}>
// //         <h2>Dashboard</h2>
// //         <p>Dashboard Works ✅</p>
// //       </div>
// //     </>
// //   );
// // }
// // import { useEffect, useState } from 'react';
// // import api from '../api/axios';
// // import Navbar from '../components/Navbar';

// // export default function Dashboard() {
// //   const [stats, setStats] = useState({
// //     projects: 0,
// //     tasks: 0,
// //     completed: 0,
// //     pending: 0
// //   });

// //   useEffect(() => {
// //     async function loadData() {
// //       try {
// //         const [projectsRes, tasksRes] = await Promise.all([
// //           api.get('/projects'),
// //           api.get('/tasks')
// //         ]);

// //         const projects = projectsRes.data.data;
// //         const tasks = tasksRes.data.data;

// //         setStats({
// //           projects: projects.length,
// //           tasks: tasks.length,
// //           completed: tasks.filter(t => t.status === 'completed').length,
// //           pending: tasks.filter(t => t.status !== 'completed').length
// //         });
// //       } catch (err) {
// //         console.error('Dashboard load failed', err);
// //       }
// //     }

// //     loadData();
// //   }, []);

// //   return (
// //     <>
// //       <Navbar />

// //       <div style={{ padding: 30 }}>
// //         <h2>Dashboard</h2>

// //         <div style={{ display: 'flex', gap: 20 }}>
// //           <Card title="Projects" value={stats.projects} />
// //           <Card title="Total Tasks" value={stats.tasks} />
// //           <Card title="Completed" value={stats.completed} />
// //           <Card title="Pending" value={stats.pending} />
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // function Card({ title, value }) {
// //   return (
// //     <div style={{
// //       padding: 20,
// //       background: '#f3f4f6',
// //       borderRadius: 8,
// //       minWidth: 150
// //     }}>
// //       <h4>{title}</h4>
// //       <h2>{value}</h2>
// //     </div>
// //   );
// // }
// // import { useEffect, useState } from 'react';
// // import api from '../api/axios';
// // import Navbar from '../components/Navbar';
// // import '../styles/dashboard.css';


// // export default function Dashboard() {
// //   const [stats, setStats] = useState({
// //     projects: 0,
// //     tasks: 0,
// //     completed: 0,
// //     pending: 0
// //   });

// //   const [projects, setProjects] = useState([]);

// //   useEffect(() => {
// //     loadDashboard();
// //   }, []);

// //   const loadDashboard = async () => {
// //     try {
// //       // 1️⃣ Get projects
// //       const projectRes = await api.get('/projects');
// //       const projectList = projectRes.data.data.projects;

// //       setProjects(projectList);

// //       // 2️⃣ Count tasks from projects (simple version)
// //       let totalTasks = 0;
// //       let completed = 0;
// //       let pending = 0;

// //       projectList.forEach(p => {
// //         totalTasks += Number(p.task_count || 0);
// //         completed += Number(p.completed_task_count || 0);
// //         pending += Number(p.task_count || 0) - Number(p.completed_task_count || 0);
// //       });

// //       setStats({
// //         projects: projectList.length,
// //         tasks: totalTasks,
// //         completed,
// //         pending
// //       });

// //     } catch (err) {
// //       console.error('Failed to load dashboard data', err);
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />

// //       <div style={{ padding: 24 }}>
// //         <h2>Dashboard</h2>

// //         {/* STATS */}
// //        <div className="stats-grid">
// //   <div className="stat-card">
// //     <div className="stat-title">Projects</div>
// //     <div className="stat-value">{stats.projects}</div>
// //   </div>

// //   <div className="stat-card">
// //     <div className="stat-title">Total Tasks</div>
// //     <div className="stat-value">{stats.tasks}</div>
// //   </div>

// //   <div className="stat-card">
// //     <div className="stat-title">Completed</div>
// //     <div className="stat-value">{stats.completed}</div>
// //   </div>

// //   <div className="stat-card">
// //     <div className="stat-title">Pending</div>
// //     <div className="stat-value">{stats.pending}</div>
// //   </div>
// // </div>


// //         {/* RECENT PROJECTS */}
// //         <h3 style={{ marginTop: 30 }}>Recent Projects</h3>

// //         {projects.length === 0 && <p>No projects found</p>}

// //         {projects.map(p => (
// //           <div key={p.id}>
// //             <strong>{p.name}</strong> — {p.status}
// //           </div>
// //         ))}
// //       </div>
// //     </>
// //   );
// // }

// // import { useEffect, useState } from 'react';
// // import api from '../api/axios';
// // import Navbar from '../components/Navbar';

// // export default function Dashboard() {
// //   const [projects, setProjects] = useState([]);
// //   const [stats, setStats] = useState({
// //     totalProjects: 0,
// //     totalTasks: 0,
// //     completedTasks: 0,
// //     pendingTasks: 0,
// //   });
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     loadDashboard();
// //   }, []);

// //   const loadDashboard = async () => {
// //     try {
// //       const projectsRes = await api.get('/projects');

// //       const projectList = projectsRes.data.data.projects || [];

// //       setProjects(projectList);

// //       setStats({
// //         totalProjects: projectList.length,
// //         totalTasks: 0,
// //         completedTasks: 0,
// //         pendingTasks: 0,
// //       });
// //     } catch (err) {
// //       console.error('Failed to load dashboard data', err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) return <p style={{ padding: 20 }}>Loading dashboard...</p>;

// //   return (
// //     <>
// //       <Navbar />

// //       <div style={{ padding: 24 }}>
// //         <h2>Dashboard</h2>

// //         {/* STATS */}
// //         <div style={{
// //           display: 'grid',
// //           gridTemplateColumns: 'repeat(4, 1fr)',
// //           gap: 16,
// //           marginTop: 20
// //         }}>
// //           <StatCard title="Projects" value={stats.totalProjects} />
// //           <StatCard title="Total Tasks" value={stats.totalTasks} />
// //           <StatCard title="Completed" value={stats.completedTasks} />
// //           <StatCard title="Pending" value={stats.pendingTasks} />
// //         </div>

// //         {/* RECENT PROJECTS */}
// //         <div style={{ marginTop: 40 }}>
// //           <h3>Recent Projects</h3>

// //           {projects.length === 0 ? (
// //             <p>No projects found</p>
// //           ) : (
// //             <ul>
// //               {projects.slice(0, 5).map(project => (
// //                 <li key={project.id} style={{ marginBottom: 8 }}>
// //                   <strong>{project.name}</strong>
// //                   <span style={{
// //                     marginLeft: 8,
// //                     padding: '2px 8px',
// //                     borderRadius: 6,
// //                     background: '#e5e7eb'
// //                   }}>
// //                     {project.status}
// //                   </span>
// //                 </li>
// //               ))}
// //             </ul>
// //           )}
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // function StatCard({ title, value }) {
// //   return (
// //     <div style={{
// //       padding: 20,
// //       borderRadius: 10,
// //       background: '#f9fafb',
// //       boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
// //     }}>
// //       <p style={{ color: '#6b7280' }}>{title}</p>
// //       <h2>{value}</h2>
// //     </div>
// //   );
// // }
// import { useEffect, useState } from 'react';
// import api from '../api/axios';
// import Navbar from '../components/Navbar';
// import { useAuth } from '../auth/AuthContext';

// export default function Dashboard() {
//   const { token, loading: authLoading } = useAuth();

//   const [projects, setProjects] = useState([]);
//   const [stats, setStats] = useState({
//     totalProjects: 0,
//     totalTasks: 0,
//     completedTasks: 0,
//     pendingTasks: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (authLoading) return;     // ⛔ wait for auth restore
//     if (!token) return;          // ⛔ not logged in
//     loadDashboard();
//   }, [authLoading, token]);


//   const loadDashboard = async () => {
//     try {
//       const res = await api.get('/projects');
//       const projectList = res.data.data.projects || [];

//       setProjects(projectList);

//       let totalTasks = 0;
//       let completed = 0;
//       let pending = 0;

//       projectList.forEach(p => {
//         totalTasks += Number(p.task_count || 0);
//         completed += Number(p.completed_task_count || 0);
//         pending += Number(p.task_count || 0) - Number(p.completed_task_count || 0);
//       });

//       setStats({
//         totalProjects: projectList.length,
//         totalTasks,
//         completedTasks: completed,
//         pendingTasks: pending,
//       });
//     } catch (err) {
//       console.error('Failed to load dashboard data', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (authLoading || loading) {
//     return <p style={{ padding: 20 }}>Loading dashboard...</p>;
//   }

//   return (
//     <>
//       <Navbar />

//       <div style={{ padding: 24 }}>
//         <h2>Dashboard</h2>

//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(4, 1fr)',
//           gap: 16,
//           marginTop: 20
//         }}>
//           <StatCard title="Projects" value={stats.totalProjects} />
//           <StatCard title="Total Tasks" value={stats.totalTasks} />
//           <StatCard title="Completed" value={stats.completedTasks} />
//           <StatCard title="Pending" value={stats.pendingTasks} />
//         </div>

//         <div style={{ marginTop: 40 }}>
//           <h3>Recent Projects</h3>

//           {projects.length === 0 ? (
//             <p>No projects found</p>
//           ) : (
//             <ul>
//               {projects.slice(0, 5).map(p => (
//                 <li key={p.id}>
//                   <strong>{p.name}</strong> — {p.status}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// function StatCard({ title, value }) {
//   return (
//     <div style={{
//       padding: 20,
//       borderRadius: 10,
//       background: '#f9fafb',
//       boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
//     }}>
//       <p style={{ color: '#6b7280' }}>{title}</p>
//       <h2>{value}</h2>
//     </div>
//   );
// }
// import { useEffect, useState } from 'react';
// import api from '../api/axios';
// import Navbar from '../components/Navbar';
// import { useAuth } from '../auth/AuthContext';

// export default function Dashboard() {
//   const { loading: authLoading, token } = useAuth();


//   const [projects, setProjects] = useState([]);
//   const [stats, setStats] = useState({
//     totalProjects: 0,
//     totalTasks: 0,
//     completedTasks: 0,
//     pendingTasks: 0,
//   });
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//   if (authLoading) return;
//   if (!token) {
//     setLoading(false);
//     return;
//   }
//   if (hasLoaded.current) return;

//   hasLoaded.current = true;
//   loadDashboard();
// }, [authLoading, token]);



//   const loadDashboard = async () => {
//     try {
//       const res = await api.get('/projects');
//       const projectList = res.data.data.projects || [];

//       let totalTasks = 0;
//       let completed = 0;
//       let pending = 0;

//       projectList.forEach(p => {
//         totalTasks += Number(p.task_count || 0);
//         completed += Number(p.completed_task_count || 0);
//         pending += Number(p.task_count || 0) - Number(p.completed_task_count || 0);
//       });

//       setProjects(projectList);
//       setStats({
//         totalProjects: projectList.length,
//         totalTasks,
//         completedTasks: completed,
//         pendingTasks: pending,
//       });
//     } catch (err) {
//       console.error('Dashboard load failed', err);
//     } finally {
//       setLoading(false); // ✅ ALWAYS reached
//     }
//   };

//   if (authLoading || loading) {
//     return <p style={{ padding: 20 }}>Loading dashboard...</p>;
//   }

//   return (
//     <>
//       <Navbar />
//       <div style={{ padding: 24 }}>
//         <h2>Dashboard</h2>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
//           <StatCard title="Projects" value={stats.totalProjects} />
//           <StatCard title="Total Tasks" value={stats.totalTasks} />
//           <StatCard title="Completed" value={stats.completedTasks} />
//           <StatCard title="Pending" value={stats.pendingTasks} />
//         </div>

//         <div style={{ marginTop: 40 }}>
//           <h3>Recent Projects</h3>
//           {projects.length === 0 ? (
//             <p>No projects found</p>
//           ) : (
//             <ul>
//               {projects.slice(0, 5).map(p => (
//                 <li key={p.id}>
//                   <strong>{p.name}</strong> — {p.status}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// function StatCard({ title, value }) {
//   return (
//     <div style={{ padding: 20, borderRadius: 10, background: '#f9fafb' }}>
//       <p>{title}</p>
//       <h2>{value}</h2>
//     </div>
//   );
// }
import { useEffect, useState, useRef } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../auth/AuthContext';

export default function Dashboard() {
  const { loading: authLoading, token } = useAuth();

  // Prevent multiple loads
  const hasLoaded = useRef(false);

  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!token) {
      setLoading(false);
      return;
    }

    if (hasLoaded.current) return;

    hasLoaded.current = true;
    loadDashboard();
  }, [authLoading, token]);

  const loadDashboard = async () => {
    try {
      const res = await api.get('/projects');

      const projectList = res.data?.data?.projects || [];

      let totalTasks = 0;
      let completed = 0;
      let pending = 0;

      projectList.forEach((p) => {
        const taskCount = Number(p.task_count || 0);
        const completedCount = Number(p.completed_task_count || 0);

        totalTasks += taskCount;
        completed += completedCount;
        pending += taskCount - completedCount;
      });

      setProjects(projectList);
      setStats({
        totalProjects: projectList.length,
        totalTasks,
        completedTasks: completed,
        pendingTasks: pending,
      });
    } catch (err) {
      console.error('Dashboard load failed', err);
      alert('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return <p style={{ padding: 20 }}>Loading dashboard...</p>;
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: 24 }}>
        <h2>Dashboard</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}
        >
          <StatCard title="Projects" value={stats.totalProjects} />
          <StatCard title="Total Tasks" value={stats.totalTasks} />
          <StatCard title="Completed" value={stats.completedTasks} />
          <StatCard title="Pending" value={stats.pendingTasks} />
        </div>

        <div style={{ marginTop: 40 }}>
          <h3>Recent Projects</h3>

          {projects.length === 0 ? (
            <p>No projects found</p>
          ) : (
            <ul>
              {projects.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <strong>{p.name}</strong> — {p.status}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 10,
        background: '#f9fafb',
      }}
    >
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}
