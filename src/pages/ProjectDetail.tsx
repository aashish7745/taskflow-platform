import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = useQuery(
    api.projects.getProject,
    projectId ? { projectId: projectId as any } : 'skip'
  );
  const tasks = useQuery(
    api.tasks.listTasks,
    projectId ? { projectId: projectId as any } : 'skip'
  );

  if (!project) {
    return <div className="loading">Loading project...</div>;
  }

  return (
    <div className="project-detail">
      <div className="project-header">
        <div>
          <h1>{project.name}</h1>
          <p className="project-description">{project.description || 'No description'}</p>
        </div>
        <span className={`project-status project-status-${project.status}`}>
          {project.status}
        </span>
      </div>

      <div className="project-stats">
        <div className="stat">
          <span className="stat-value">{tasks?.length || 0}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        <div className="stat">
          <span className="stat-value">
            {tasks?.filter((t) => t.status === 'done').length || 0}
          </span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat">
          <span className="stat-value">{project.memberDetails?.length || 0}</span>
          <span className="stat-label">Members</span>
        </div>
      </div>

      <div className="project-content">
        <div className="tasks-section">
          <h2>Tasks</h2>
          <div className="tasks-list">
            {tasks && tasks.length === 0 ? (
              <p className="empty-state">No tasks in this project</p>
            ) : (
              tasks?.map((task) => (
                <div key={task._id} className="task-card">
                  <h3>{task.title}</h3>
                  <p className="task-description">{task.description}</p>
                  <div className="task-meta">
                    <span className={`task-status task-status-${task.status}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span className={`task-priority task-priority-${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="members-section">
          <h2>Members</h2>
          <div className="members-list">
            {project.memberDetails?.map((member) => (
              <div key={member._id} className="member-item">
                <div className="member-avatar">
                  {member.name.charAt(0).toUpperCase()}
                </div>
                <div className="member-info">
                  <p className="member-name">{member.name}</p>
                  <p className="member-email">{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

