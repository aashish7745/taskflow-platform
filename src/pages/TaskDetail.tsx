import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import './TaskDetail.css';

export default function TaskDetail() {
  const { taskId } = useParams<{ taskId: string }>();
  const task = useQuery(
    api.tasks.getTask,
    taskId ? { taskId: taskId as any } : 'skip'
  );

  if (!task) {
    return <div className="loading">Loading task...</div>;
  }

  return (
    <div className="task-detail">
      <div className="task-header">
        <div>
          <h1>{task.title}</h1>
          <p className="task-meta-info">
            Created by {task.creator?.name} • {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="task-badges">
          <span className={`task-status task-status-${task.status}`}>
            {task.status.replace('_', ' ')}
          </span>
          <span className={`task-priority task-priority-${task.priority}`}>
            {task.priority}
          </span>
        </div>
      </div>

      <div className="task-content">
        <div className="task-main">
          <div className="task-section">
            <h2>Description</h2>
            <p className="task-description">
              {task.description || 'No description provided'}
            </p>
          </div>

          {task.dueDate && (
            <div className="task-section">
              <h2>Due Date</h2>
              <p>{new Date(task.dueDate).toLocaleDateString()}</p>
            </div>
          )}

          {task.tags && task.tags.length > 0 && (
            <div className="task-section">
              <h2>Tags</h2>
              <div className="tags-list">
                {task.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="task-section">
            <h2>Comments ({task.comments?.length || 0})</h2>
            <div className="comments-list">
              {task.comments && task.comments.length === 0 ? (
                <p className="empty-state">No comments yet</p>
              ) : (
                task.comments?.map((comment) => (
                  <div key={comment._id} className="comment-item">
                    <div className="comment-header">
                      <span className="comment-author">{comment.author?.name}</span>
                      <span className="comment-date">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="comment-content">{comment.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="task-sidebar">
          <div className="sidebar-section">
            <h3>Assignee</h3>
            {task.assignee ? (
              <div className="assignee-info">
                <div className="assignee-avatar">
                  {task.assignee.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="assignee-name">{task.assignee.name}</p>
                  <p className="assignee-email">{task.assignee.email}</p>
                </div>
              </div>
            ) : (
              <p className="empty-state">Unassigned</p>
            )}
          </div>

          <div className="sidebar-section">
            <h3>Project</h3>
            <p className="project-link">{task.project?.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

