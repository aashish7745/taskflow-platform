import React, { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import './Projects.css';

export default function Projects() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  const projects = useQuery(
    api.projects.listProjects,
    user ? { userId: user._id } : 'skip'
  );
  const createProject = useMutation(api.projects.createProject);

  const filteredProjects = projects?.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !projectName) return;

    try {
      await createProject({
        name: projectName,
        description: projectDescription,
        ownerId: user._id,
        isPublic: false,
      });
      setProjectName('');
      setProjectDescription('');
      setShowCreateModal(false);
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  return (
    <div className="projects-page">
      <div className="page-header">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          className="create-btn"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={20} />
          New Project
        </button>
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Project</h2>
            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <label>Project Name</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  rows={3}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="projects-grid">
        {filteredProjects && filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects found</p>
            <button
              className="create-btn"
              onClick={() => setShowCreateModal(true)}
            >
              Create your first project
            </button>
          </div>
        ) : (
          filteredProjects?.map((project) => (
            <Link
              key={project._id}
              to={`/projects/${project._id}`}
              className="project-card"
            >
              <h3>{project.name}</h3>
              <p className="project-card-description">
                {project.description || 'No description'}
              </p>
              <div className="project-card-footer">
                <span className={`project-status project-status-${project.status}`}>
                  {project.status}
                </span>
                <span className="project-members">
                  {project.members.length} member{project.members.length !== 1 ? 's' : ''}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

