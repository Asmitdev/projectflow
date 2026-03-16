
import React from 'react';

interface BadgeProps { status: string; }

const Badge: React.FC<BadgeProps> = ({ status }) => {
  const styles: Record<string, string> = {
    active:       'bg-emerald-100 text-emerald-700 border-emerald-200',
    completed:    'bg-slate-100 text-slate-600 border-slate-200',
    todo:         'bg-amber-100 text-amber-700 border-amber-200',
    'in-progress':'bg-blue-100 text-blue-700 border-blue-200',
    done:         'bg-green-100 text-green-700 border-green-200',
  };
  const labels: Record<string, string> = {
    active: 'Active', completed: 'Completed',
    todo: 'To Do', 'in-progress': 'In Progress', done: 'Done',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] ?? 'bg-gray-100 text-gray-600 border-gray-200'}`}>
      {labels[status] ?? status}
    </span>
  );
};
export default Badge;

