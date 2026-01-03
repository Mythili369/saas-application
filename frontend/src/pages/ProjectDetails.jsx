// import { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import api from '../api/axios';
// import Navbar from '../components/Navbar';
// import TaskForm from '../components/TaskForm';
// import KanbanColumn from '../components/KanbanColumn';

// export default function ProjectDetails() {
//   const { projectId } = useParams();

//   const [project, setProject] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadProject();
//   }, [projectId]);

//   const loadProject = async () => {
//     try {
//       const projectRes = await api.get(`/projects/${projectId}`);
//       const tasksRes = await api.get(`/projects/${projectId}/tasks`);

//       setProject(projectRes.data.data);
//       setTasks(tasksRes.data.data.tasks || []);
//     } catch (err) {
//       console.error('Failed to load project', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const todoTasks = tasks.filter(t => t.status === 'todo');
//   const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
//   const completedTasks = tasks.filter(t => t.status === 'completed');

//   if (loading) return <p>Loading project...</p>;
//   if (!project) return <p>Project not found</p>;

//   return (
//     <>
//       <Navbar />

//       <div style={{ padding: 24 }}>
//         <h2>{project.name}</h2>
//         <p>{project.description}</p>

//         <hr />

//         {isAdmin && (
//   <TaskForm projectId={projectId} onTaskCreated={loadProject} />
// )}


//         <h3 style={{ marginTop: 30 }}>Tasks</h3>

//         <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
//           <KanbanColumn title="Todo" tasks={todoTasks} onUpdate={loadProject} />
//           <KanbanColumn title="In Progress" tasks={inProgressTasks} onUpdate={loadProject} />
//           <KanbanColumn title="Completed" tasks={completedTasks} onUpdate={loadProject} />
//         </div>
//       </div>
//     </>
//   );
// }
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import KanbanColumn from '../components/KanbanColumn';
import { useAuth } from '../auth/AuthContext';

export default function ProjectDetails() {
  const { projectId } = useParams();
  const { user } = useAuth();               // ✅ get logged-in user
  const isAdmin = user?.role === 'tenant_admin'; // ✅ define isAdmin

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    try {
      const projectRes = await api.get(`/projects/${projectId}`);
      const tasksRes = await api.get(`/projects/${projectId}/tasks`);

      setProject(projectRes.data.data);
      setTasks(tasksRes.data.data.tasks || []);
    } catch (err) {
      console.error('Failed to load project', err);
    } finally {
      setLoading(false);
    }
  };

  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  if (loading) return <p>Loading project...</p>;
  if (!project) return <p>Project not found</p>;

  return (
    <>
      <Navbar />

      <div style={{ padding: 24 }}>
        <h2>{project.name}</h2>
        <p>{project.description}</p>

        <hr />

        {/* ✅ ADMIN ONLY: Create Task */}
        {isAdmin && (
          <TaskForm projectId={projectId} onTaskCreated={loadProject} />
        )}

        <h3 style={{ marginTop: 30 }}>Tasks</h3>

        <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
          <KanbanColumn title="Todo" tasks={todoTasks} onUpdate={loadProject} />
          <KanbanColumn title="In Progress" tasks={inProgressTasks} onUpdate={loadProject} />
          <KanbanColumn title="Completed" tasks={completedTasks} onUpdate={loadProject} />
        </div>
      </div>
    </>
  );
}
