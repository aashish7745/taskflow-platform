import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import './Tasks.css';

export default function Tasks() {
  const { user } = useAuthStore();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const tasks = useQuery(
    api.tasks.listTasks,
    user ? { assigneeId: user._id } : 'skip'
  );

  const filteredTasks = tasks?.filter((task) => {
    if (statusFilter !== 'all' && task.status !== statusFilter) return false;
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>My Tasks</h1>
        <div className="filters">
          <div className="filter-group">
            <Filter size={16} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="filter-group">
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      <div className="tasks-grid">
        {filteredTasks && filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found</p>
          </div>
        ) : (
          filteredTasks?.map((task) => (
            <Link
              key={task._id}
              to={`/tasks/${task._id}`}
              className="task-card"
            >
              <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`task-priority task-priority-${task.priority}`}>
                  {task.priority}
                </span>
              </div>
              <p className="task-description">
                {task.description || 'No description'}
              </p>
              <div className="task-footer">
                <span className="task-project">{task.project?.name}</span>
                <span className={`task-status task-status-${task.status}`}>
                  {task.status.replace('_', ' ')}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

