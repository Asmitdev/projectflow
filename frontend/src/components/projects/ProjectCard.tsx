
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import type { Project } from '../../types';
import Badge from '../common/Badge';
import Button from '../common/Button';

interface Props {
  project: Project;
  onEdit: (p: Project) => void;
  onDelete: (id: string) => void;
}

const ProjectCard: React.FC<Props> = ({ project, onEdit, onDelete }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-blue-200 transition-all group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3
          onClick={() => navigate(`/projects/${project._id}`)}
          className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 cursor-pointer transition-colors line-clamp-1"
        >
          {project.title}
        </h3>
        <Badge status={project.status} />
      </div>
      <p className="text-sm text-gray-500 line-clamp-2 mb-4 min-h-[2.5rem]">
        {project.description || 'No description provided.'}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {project.taskCount ?? 0} tasks
          </span>
          <span>{format(new Date(project.createdAt), 'MMM d, yyyy')}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="ghost" onClick={() => onEdit(project)}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Button>
          <Button size="sm" variant="ghost"
            className="hover:text-red-500 hover:bg-red-50"
            onClick={() => onDelete(project._id)}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
          <Button size="sm" variant="ghost" onClick={() => navigate(`/projects/${project._id}`)}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
};
export default ProjectCard;
