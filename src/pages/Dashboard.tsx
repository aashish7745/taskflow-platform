import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { FolderKanban, CheckSquare, Users, TrendingUp } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuthStore();
  const projects = useQuery(
    api.projects.listProjects,
    user ? { userId: user._id } : 'skip'
  );
  const tasks = useQuery(
    api.tasks.listTasks,
    user ? { assigneeId: user._id } : 'skip'
  );

  const stats = {
    projects: projects?.length || 0,
    tasks: tasks?.length || 0,
    completedTasks: tasks?.filter((t) => t.status === 'done').length || 0,
    activeProjects: projects?.filter((p) => p.status === 'active').length || 0,
  };

  const recentTasks = tasks?.slice(0, 5) || [];

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dbeafe' }}>
            <FolderKanban size={24} color="#3b82f6" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Projects</p>
            <p className="stat-value">{stats.projects}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dcfce7' }}>
            <CheckSquare size={24} color="#10b981" />
          </div>
          <div className="stat-content">
            <p className="stat-label">My Tasks</p>
            <p className="stat-value">{stats.tasks}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fef3c7' }}>
            <TrendingUp size={24} color="#f59e0b" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Completed</p>
            <p className="stat-value">{stats.completedTasks}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#e0e7ff' }}>
            <Users size={24} color="#6366f1" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Active Projects</p>
            <p className="stat-value">{stats.activeProjects}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h3>Recent Tasks</h3>
            <Link to="/tasks" className="view-all-link">
              View all
            </Link>
          </div>
          <div className="tasks-list">
            {recentTasks.length === 0 ? (
              <p className="empty-state">No tasks assigned</p>
            ) : (
              recentTasks.map((task) => (
                <Link
                  key={task._id}
                  to={`/tasks/${task._id}`}
                  className="task-item"
                >
                  <div className="task-info">
                    <h4>{task.title}</h4>
                    <p className="task-project">{task.project?.name}</p>
                  </div>
                  <span className={`task-status task-status-${task.status}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h3>My Projects</h3>
            <Link to="/projects" className="view-all-link">
              View all
            </Link>
          </div>
          <div className="projects-list">
            {projects && projects.length === 0 ? (
              <p className="empty-state">No projects yet</p>
            ) : (
              projects?.slice(0, 5).map((project) => (
                <Link
                  key={project._id}
                  to={`/projects/${project._id}`}
                  className="project-item"
                >
                  <h4>{project.name}</h4>
                  <p className="project-description">{project.description}</p>
                  <span className={`project-status project-status-${project.status}`}>
                    {project.status}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

