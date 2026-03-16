import React from 'react';
import { useForm } from 'react-hook-form';
import type { Project, ProjectFormData } from '../../types';
import Input from '../common/Input';
import Button from '../common/Button';

interface Props {
  onSubmit: (data: ProjectFormData) => Promise<void>;
  initialData?: Project | null;
  isLoading?: boolean;
}

const ProjectForm: React.FC<Props> = ({ onSubmit, initialData, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    defaultValues: {
      title:       initialData?.title       || '',
      description: initialData?.description || '',
      status:      initialData?.status      || 'active',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        label="Project Title"
        required
        placeholder="e.g. E-Commerce Platform"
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
          placeholder="Describe the project goals..."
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

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Status</label>
        <select
          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none
            focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-gray-400 bg-white"
          {...register('status')}
        >
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <Button type="submit" isLoading={isLoading} className="w-full mt-2">
        {initialData ? 'Update Project' : 'Create Project'}
      </Button>
    </form>
  );
};
export default ProjectForm;