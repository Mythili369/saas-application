// // // import { useEffect, useState } from 'react';
// // // import { Link } from 'react-router-dom';
// // // import Navbar from '../components/Navbar';
// // // import api from '../api/axios';

// // // export default function Projects() {
// // //   const [projects, setProjects] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState('');

// // //   useEffect(() => {
// // //     const fetchProjects = async () => {
// // //       try {
// // //         const res = await api.get('/projects');
// // //         setProjects(res.data.data.projects);
// // //       } catch (err) {
// // //         setError('Failed to load projects');
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchProjects();
// // //   }, []);

// // //   return (
// // //     <>
// // //       <Navbar />

// // //       <div style={{ padding: 40 }}>
// // //         <h2>Projects</h2>

// // //         {loading && <p>Loading projects...</p>}
// // //         {error && <p style={{ color: 'red' }}>{error}</p>}

// // //         {!loading && projects.length === 0 && (
// // //           <p>No projects found</p>
// // //         )}

// // //         {projects.map(project => (
// // //           <div
// // //             key={project.id}
// // //             style={{
// // //               border: '1px solid #ddd',
// // //               padding: 16,
// // //               marginBottom: 12,
// // //               borderRadius: 8
// // //             }}
// // //           >
// // //             <h3>
// // //               <Link to={`/projects/${project.id}`}>
// // //                 {project.name}
// // //               </Link>
// // //             </h3>

// // //             <p>{project.description}</p>
// // //             <p>Status: <b>{project.status}</b></p>
// // //             <p>Tasks: {project.task_count}</p>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </>
// // //   );
// // // }
// // import { useEffect, useState } from 'react';
// // import { Link } from 'react-router-dom';
// // import Navbar from '../components/Navbar';
// // import api from '../api/axios';

// // export default function Projects() {
// //   const [projects, setProjects] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState('');

// //   // create project state
// //   const [name, setName] = useState('');
// //   const [description, setDescription] = useState('');
// //   const [creating, setCreating] = useState(false);

// //   const fetchProjects = async () => {
// //     try {
// //       const res = await api.get('/projects');
// //       setProjects(res.data.data.projects || []);
// //     } catch (err) {
// //       setError('Failed to load projects');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchProjects();
// //   }, []);

// //   const createProject = async (e) => {
// //     e.preventDefault();
// //     if (!name) return;

// //     try {
// //       setCreating(true);
// //       await api.post('/projects', {
// //         name,
// //         description
// //       });

// //       setName('');
// //       setDescription('');
// //       fetchProjects(); // reload projects
// //     } catch (err) {
// //       alert('Failed to create project');
// //     } finally {
// //       setCreating(false);
// //     }
// //   };

// //   return (
// //     <>
// //       <Navbar />

// //       <div style={{ padding: 40 }}>
// //         <h2>Projects</h2>

// //         {/* CREATE PROJECT FORM */}
// //         <form onSubmit={createProject} style={{ marginBottom: 30 }}>
// //           <h3>Create Project</h3>

// //           <input
// //             placeholder="Project name"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             required
// //           />
// //           <br /><br />

// //           <textarea
// //             placeholder="Project description"
// //             value={description}
// //             onChange={(e) => setDescription(e.target.value)}
// //           />
// //           <br /><br />

// //           <button disabled={creating}>
// //             {creating ? 'Creating...' : 'Create Project'}
// //           </button>
// //         </form>

// //         {/* PROJECT LIST */}
// //         {loading && <p>Loading projects...</p>}
// //         {error && <p style={{ color: 'red' }}>{error}</p>}

// //         {!loading && projects.length === 0 && (
// //           <p>No projects found</p>
// //         )}

// //         {projects.map((project) => (
// //           <div
// //             key={project.id}
// //             style={{
// //               border: '1px solid #ddd',
// //               padding: 16,
// //               marginBottom: 12,
// //               borderRadius: 8,
// //             }}
// //           >
// //             <h3>
// //               <Link to={`/projects/${project.id}`}>
// //                 {project.name}
// //               </Link>
// //             </h3>

// //             <p>{project.description}</p>
// //             <p>Status: <b>{project.status}</b></p>
// //             <p>Tasks: {project.task_count}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </>
// //   );
// // }
// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import Navbar from '../components/Navbar';
// import api from '../api/axios';

// export default function Projects() {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // toggle create project form
//   const [showForm, setShowForm] = useState(false);

//   // create project state
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [creating, setCreating] = useState(false);

//   const fetchProjects = async () => {
//     try {
//       const res = await api.get('/projects');
//       setProjects(res.data?.data?.projects || []);
//     } catch (err) {
//       setError('Failed to load projects');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const createProject = async (e) => {
//     e.preventDefault();
//     if (!name) return;

//     try {
//       setCreating(true);
//       await api.post('/projects', {
//         name,
//         description,
//       });

//       setName('');
//       setDescription('');
//       setShowForm(false); // hide form after create
//       fetchProjects();
//     } catch (err) {
//       alert('Failed to create project');
//     } finally {
//       setCreating(false);
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       <div style={{ padding: 40 }}>
//         <h2>Projects</h2>

//         {/* TOGGLE BUTTON */}
//         <button
//           onClick={() => setShowForm(!showForm)}
//           style={{ marginBottom: 20 }}
//         >
//           {showForm ? 'Cancel' : 'Create Project'}
//         </button>

//         {/* CREATE PROJECT FORM */}
//         {showForm && (
//           <form onSubmit={createProject} style={{ marginBottom: 30 }}>
//             <h3>Create Project</h3>

//             <input
//               placeholder="Project name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//             <br /><br />

//             <textarea
//               placeholder="Project description"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             />
//             <br /><br />

//             <button disabled={creating}>
//               {creating ? 'Creating...' : 'Create Project'}
//             </button>
//           </form>
//         )}

//         {/* PROJECT LIST */}
//         {loading && <p>Loading projects...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}

//         {!loading && projects.length === 0 && (
//           <p>No projects found</p>
//         )}

//         {projects.map((project) => (
//           <div
//             key={project.id}
//             style={{
//               border: '1px solid #ddd',
//               padding: 16,
//               marginBottom: 12,
//               borderRadius: 8,
//             }}
//           >
//             <h3>
//               <Link to={`/projects/${project.id}`}>
//                 {project.name}
//               </Link>
//             </h3>

//             <p>{project.description}</p>
//             <p>Status: <b>{project.status}</b></p>
//             <p>Tasks: {project.task_count}</p>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';

export default function Projects() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'tenant_admin';

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // toggle create project form (ADMIN ONLY)
  const [showForm, setShowForm] = useState(false);

  // create project state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data?.data?.projects || []);
    } catch (err) {
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    if (!name) return;

    try {
      setCreating(true);
      await api.post('/projects', {
        name,
        description,
      });

      setName('');
      setDescription('');
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      alert('Failed to create project');
    } finally {
      setCreating(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: 40 }}>
        <h2>Projects</h2>

        {/* CREATE PROJECT (ADMIN ONLY) */}
        {isAdmin && (
          <>
            <button
              onClick={() => setShowForm(!showForm)}
              style={{ marginBottom: 20 }}
            >
              {showForm ? 'Cancel' : 'Create Project'}
            </button>

            {showForm && (
              <form onSubmit={createProject} style={{ marginBottom: 30 }}>
                <h3>Create Project</h3>

                <input
                  placeholder="Project name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <br /><br />

                <textarea
                  placeholder="Project description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <br /><br />

                <button disabled={creating}>
                  {creating ? 'Creating...' : 'Create Project'}
                </button>
              </form>
            )}
          </>
        )}

        {/* PROJECT LIST */}
        {loading && <p>Loading projects...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!loading && projects.length === 0 && (
          <p>No projects found</p>
        )}

        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              border: '1px solid #ddd',
              padding: 16,
              marginBottom: 12,
              borderRadius: 8,
            }}
          >
            <h3>
              <Link to={`/projects/${project.id}`}>
                {project.name}
              </Link>
            </h3>

            <p>{project.description}</p>
            <p>Status: <b>{project.status}</b></p>
            <p>Tasks: {project.task_count}</p>
          </div>
        ))}
      </div>
    </>
  );
}
