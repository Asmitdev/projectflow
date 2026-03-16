
import React from 'react';
import { format, isPast, isToday } from 'date-fns';
import type { Task } from '../../types';
import Badge from '../common/Badge';
import Button from '../common/Button';

const NEXT_STATUS: Record<Task['status'], Task['status']> = {
  'todo': 'in-progress',
  'in-progress': 'done',
  'done': 'todo',
};

interface Props {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const TaskCard: React.FC<Props> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue  = task.dueDate && isPast(new Date(task.dueDate))  && task.status !== 'done';
  const isDueToday = task.dueDate && isToday(new Date(task.dueDate));

  return (
    <div className={`bg-white rounded-xl border p-4 hover:shadow-md transition-all group
      ${task.status === 'done' ? 'opacity-70 border-gray-100' : 'border-gray-200 hover:border-blue-200'}`}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className={`text-sm font-semibold leading-snug
          ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
          {task.title}
        </h4>
        <Badge status={task.status} />
      </div>
      {task.description && (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {task.dueDate && (
            <span className={`text-xs flex items-center gap-1 font-medium
              ${isOverdue ? 'text-red-500' : isDueToday ? 'text-amber-500' : 'text-gray-400'}`}>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {isOverdue ? 'Overdue · ' : isDueToday ? 'Today · ' : ''}
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
          <button
            onClick={() => onStatusChange(task._id, NEXT_STATUS[task.status])}
            className="text-xs text-blue-500 hover:text-blue-700 font-medium hover:underline"
          >
            → {NEXT_STATUS[task.status].replace('-', ' ')}
          </button>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="ghost" onClick={() => onEdit(task)}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Button>
          <Button size="sm" variant="ghost"
            className="hover:text-red-500 hover:bg-red-50"
            onClick={() => onDelete(task._id)}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
};
export default TaskCard;
