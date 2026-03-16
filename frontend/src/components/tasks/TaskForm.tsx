
import React from 'react';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';
import type { Task, TaskFormData } from '../../types';
import Input from '../common/Input';
import Button from '../common/Button';

interface Props {
  onSubmit: (data: TaskFormData) => Promise<void>;
  initialData?: Task | null;
  isLoading?: boolean;
}

const TaskForm: React.FC<Props> = ({ onSubmit, initialData, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      title:       initialData?.title       || '',
      description: initialData?.description || '',
      status:      initialData?.status      || 'todo',
      dueDate:     initialData?.dueDate
        ? format(new Date(initialData.dueDate), 'yyyy-MM-dd')
        : '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        label="Task Title"
        required
        placeholder="e.g. Design database schema"
        error={errors.title?.message}
        {...register('title', {
          required: 'Title is required',
          minLength: { value: 3, message: 'Min 3 characters' },
          maxLength: { value: 100, message: 'Max 100 characters' },
        })}
      />

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea
          rows={3}
          placeholder="What needs to be done?"
          className={`w-full px-3.5 py-2.5 border rounded-xl text-sm resize-none outline-none transition-colors
            focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${errors.description ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-gray-400'}`}
          {...register('description', {
            maxLength: { value: 500, message: 'Max 500 characters' },
          })}
        />
        {errors.description && (
          <p className="text-xs text-red-600">⚠ {errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Status</label>
          <select
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none
              focus:ring-2 focus:ring-blue-500 bg-white hover:border-gray-400"
            {...register('status')}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <Input
          label="Due Date"
          type="date"
          error={errors.dueDate?.message}
          {...register('dueDate')}
        />
      </div>

      <Button type="submit" isLoading={isLoading} className="w-full mt-2">
        {initialData ? 'Update Task' : 'Create Task'}
      </Button>
    </form>
  );
};
export default TaskForm;