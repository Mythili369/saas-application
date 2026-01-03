import TaskCard from './TaskCard';

export default function KanbanColumn({ title, tasks, onUpdate }) {
  return (
    <div style={{
      flex: 1,
      background: '#f3f4f6',
      padding: 12,
      borderRadius: 8
    }}>
      <h3>{title}</h3>

      {tasks.length === 0 && (
        <p style={{ color: '#6b7280' }}>No tasks</p>
      )}

      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdated={onUpdate}
        />
      ))}
    </div>
  );
}
