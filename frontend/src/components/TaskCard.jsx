// // // import api from '../api/axios';

// // // export default function TaskCard({ task, onUpdated }) {
// // //   const changeStatus = async (e) => {
// // //     try {
// // //       await api.patch(`/tasks/${task.id}/status`, {
// // //         status: e.target.value
// // //       });
// // //       onUpdated();
// // //     } catch (err) {
// // //       console.error('Failed to update status', err);
// // //     }
// // //   };

// // //   const deleteTask = async () => {
// // //     if (!confirm('Delete this task?')) return;

// // //     try {
// // //       await api.delete(`/tasks/${task.id}`);
// // //       onUpdated();
// // //     } catch (err) {
// // //       console.error('Failed to delete task', err);
// // //     }
// // //   };

// // //   return (
// // //     <div style={{
// // //       padding: 16,
// // //       marginBottom: 12,
// // //       borderRadius: 8,
// // //       background: '#f9fafb',
// // //       boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// // //     }}>
// // //       <h4>{task.title}</h4>

// // //       <select value={task.status} onChange={changeStatus}>
// // //         <option value="todo">Todo</option>
// // //         <option value="in_progress">In Progress</option>
// // //         <option value="completed">Completed</option>
// // //       </select>

// // //       <button
// // //         onClick={deleteTask}
// // //         style={{ marginLeft: 12, color: 'red' }}
// // //       >
// // //         Delete
// // //       </button>
// // //     </div>
// // //   );
// // // }
// // import api from '../api/axios';

// // export default function TaskCard({ task, onUpdated }) {

// //   const moveStatus = async (status) => {
// //     await api.patch(`/tasks/${task.id}/status`, { status });
// //     onUpdated();
// //   };

// //   const deleteTask = async () => {
// //     if (!window.confirm('Delete task?')) return;
// //     await api.delete(`/tasks/${task.id}`);
// //     onUpdated();
// //   };

// //   return (
// //     <div style={{
// //       background: '#fff',
// //       padding: 12,
// //       marginBottom: 10,
// //       borderRadius: 6,
// //       boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
// //     }}>
// //       <strong>{task.title}</strong>

// //       <div style={{ marginTop: 8 }}>
// //         {task.status !== 'todo' && (
// //           <button onClick={() => moveStatus('todo')}>⬅ Todo</button>
// //         )}

// //         {task.status !== 'in_progress' && (
// //           <button onClick={() => moveStatus('in_progress')}>
// //             🔄 In Progress
// //           </button>
// //         )}

// //         {task.status !== 'completed' && (
// //           <button onClick={() => moveStatus('completed')}>
// //             ✅ Done
// //           </button>
// //         )}
// //       </div>

// //       <button
// //         onClick={deleteTask}
// //         style={{ color: 'red', marginTop: 6 }}
// //       >
// //         Delete
// //       </button>
// //     </div>
// //   );
// // }
// import { useEffect, useState } from 'react';
// import api from '../api/axios';
// import { useAuth } from '../auth/AuthContext';

// export default function TaskCard({ task, onUpdated }) {
//   const { user } = useAuth();
//   const isAdmin = user?.role === 'tenant_admin';

//   const [users, setUsers] = useState([]);
//   const [assignedTo, setAssignedTo] = useState(task.assigned_to || '');

//   // 🔹 Load users for assignment (admin only)
//   useEffect(() => {
//     if (!isAdmin) return;

//     const loadUsers = async () => {
//       try {
//         const res = await api.get(`/projects/${task.project_id}/users`);
//         setUsers(res.data.data.users || []);
//       } catch (err) {
//         console.error('Failed to load users');
//       }
//     };

//     loadUsers();
//   }, [isAdmin, task.project_id]);

//   // 🔹 Assign / unassign user
//   const updateAssignment = async (e) => {
//     const userId = e.target.value || null;
//     setAssignedTo(userId);

//     try {
//       await api.put(`/tasks/${task.id}`, {
//         assignedTo: userId
//       });
//       onUpdated();
//     } catch {
//       alert('Failed to assign user');
//     }
//   };

//   // 🔹 Status update
//   const moveStatus = async (status) => {
//     await api.patch(`/tasks/${task.id}/status`, { status });
//     onUpdated();
//   };

//   // 🔹 Delete task
//   const deleteTask = async () => {
//     if (!window.confirm('Delete task?')) return;
//     await api.delete(`/tasks/${task.id}`);
//     onUpdated();
//   };

//   return (
//     <div style={{
//       background: '#fff',
//       padding: 12,
//       marginBottom: 10,
//       borderRadius: 6,
//       boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
//     }}>
//       <strong>{task.title}</strong>

//       {/* ASSIGNEE */}
//       <div style={{ marginTop: 8 }}>
//         <b>Assigned to:</b>{' '}
//         {isAdmin ? (
//           <select value={assignedTo || ''} onChange={updateAssignment}>
//             <option value="">Unassigned</option>
//             {users.map(u => (
//               <option key={u.id} value={u.id}>
//                 {u.full_name}
//               </option>
//             ))}
//           </select>
//         ) : (
//           <span>{task.assigned_user_name || 'Unassigned'}</span>
//         )}
//       </div>

//       {/* STATUS BUTTONS */}
//       <div style={{ marginTop: 8 }}>
//         {task.status !== 'todo' && (
//           <button onClick={() => moveStatus('todo')}>⬅ Todo</button>
//         )}

//         {task.status !== 'in_progress' && (
//           <button onClick={() => moveStatus('in_progress')}>
//             🔄 In Progress
//           </button>
//         )}

//         {task.status !== 'completed' && (
//           <button onClick={() => moveStatus('completed')}>
//             ✅ Done
//           </button>
//         )}
//       </div>

//       {/* DELETE */}
//       {isAdmin && (
//         <button
//           onClick={deleteTask}
//           style={{ color: 'red', marginTop: 6 }}
//         >
//           Delete
//         </button>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';

export default function TaskCard({ task, onUpdated }) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'tenant_admin';

  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState(task.assigned_id || '');

  // 🔹 Load users for assignment (ADMIN ONLY)
  useEffect(() => {
    if (!isAdmin) return;

    const loadUsers = async () => {
      try {
        const res = await api.get('/users');
        setUsers(res.data.data.users || []);
      } catch (err) {
        console.error('Failed to load users', err);
      }
    };

    loadUsers();
  }, [isAdmin]);

  // 🔹 Assign / unassign user
  const updateAssignment = async (e) => {
    const userId = e.target.value || null;
    setAssignedTo(userId);

    try {
      await api.put(`/tasks/${task.id}`, {
        assignedTo: userId
      });
      onUpdated();
    } catch (err) {
      alert('Failed to assign user');
    }
  };

  // 🔹 Status update (user & admin)
  const moveStatus = async (status) => {
    await api.patch(`/tasks/${task.id}/status`, { status });
    onUpdated();
  };

  // 🔹 Delete task (admin only)
  const deleteTask = async () => {
    if (!window.confirm('Delete task?')) return;
    await api.delete(`/tasks/${task.id}`);
    onUpdated();
  };

  return (
    <div
      style={{
        background: '#fff',
        padding: 12,
        marginBottom: 10,
        borderRadius: 6,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}
    >
      <strong>{task.title}</strong>

      {/* ASSIGNEE */}
      <div style={{ marginTop: 8, fontSize: 14 }}>
        <b>Assigned to:</b>{' '}
        {isAdmin ? (
          <select value={assignedTo || ''} onChange={updateAssignment}>
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.full_name}
              </option>
            ))}
          </select>
        ) : (
          // <span>{task.assigned_to_name || 'Unassigned'}</span>
          <span>{task.full_name || 'Unassigned'}</span>

        )}
      </div>

      {/* STATUS */}
      <div style={{ marginTop: 8 }}>
        {task.status !== 'todo' && (
          <button onClick={() => moveStatus('todo')}>⬅ Todo</button>
        )}
        {task.status !== 'in_progress' && (
          <button onClick={() => moveStatus('in_progress')}>
            🔄 In Progress
          </button>
        )}
        {task.status !== 'completed' && (
          <button onClick={() => moveStatus('completed')}>
            ✅ Done
          </button>
        )}
      </div>
{/* COMPLETED MESSAGE */}
{task.status === 'completed' && task.completed_by_name && (
  <p style={{ color: 'green', marginTop: 6, fontSize: 13 }}>
    ✔ Completed by <b>{task.completed_by_name}</b>
    <br />
    🕒 {new Date(task.completed_at).toLocaleString()}
  </p>
)}

    
      {/* DELETE */}
      {isAdmin && (
        <button
          onClick={deleteTask}
          style={{ color: 'red', marginTop: 6 }}
        >
          Delete
        </button>
      )}
    </div>
  );
}
