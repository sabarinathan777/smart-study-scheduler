import { useState } from 'react';
import { taskPrioritiesList } from '../constants/taskConfig';
import { useTasks } from '../context/TaskContext';
import { toast } from 'react-hot-toast';

export default function EditForm({ task, onClose }) {
  const { dispatch } = useTasks();

  const [form, setForm] = useState({
    title: task.title || '',
    description: task.description || '',
    duration: task.duration || '',
    dueDate: task.dueDate || '',
    priority: task.priority || 'Medium',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!form.dueDate) {
      newErrors.dueDate = 'Due Date is required';
    } else {
      const today = new Date().setHours(0, 0, 0, 0);
      const selectedDate = new Date(form.dueDate).setHours(0, 0, 0, 0);
      const maxFutureDate = new Date();
      maxFutureDate.setFullYear(maxFutureDate.getFullYear() + 10);

      if (selectedDate < today) {
        newErrors.dueDate = 'Due Date cannot be in the past';
      } else if (selectedDate > maxFutureDate.getTime()) {
        newErrors.dueDate = 'Due Date is too far in the future';
      }
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    dispatch({
      type: 'EDIT_TASK',
      payload: {
        ...task,
        ...form,
      },
    });
    toast.success('Task Updated successfully!');

    onClose();
  };

  return (
    <div>
      <h1 className="text-center text-2xl font-bold text-gray-900 dark:text-white">
        Edit Study Task
      </h1>
      <hr className="mb-2 mt-2 border-gray-300 dark:border-gray-600" />
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="title"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Task Title *"
            value={form.title}
            onChange={handleChange}
            className={`w-full rounded-lg border bg-white p-2 focus:outline-none focus:ring-2 dark:bg-gray-900 dark:text-white ${
              errors.title
                ? 'border-red-500 focus:ring-red-300'
                : 'border-gray-300 focus:ring-blue-300 dark:border-gray-600'
            }`}
          />
          {errors.title && <div className="mt-1 text-sm text-red-500">{errors.title}</div>}
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="duration"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
          >
            Duration (minutes)
          </label>
          <input
            id="duration"
            name="duration"
            type="number"
            min="1"
            placeholder="Duration in minutes"
            value={form.duration}
            onChange={handleChange}
            className={`w-full rounded-lg border bg-white p-2 focus:outline-none focus:ring-2 dark:bg-gray-900 dark:text-white ${
              errors.duration
                ? 'border-red-500 focus:ring-red-300'
                : 'border-gray-300 focus:ring-blue-300 dark:border-gray-600'
            }`}
          />
          {errors.duration && <div className="mt-1 text-sm text-red-500">{errors.duration}</div>}
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className={`w-full rounded-lg border bg-white p-2 focus:outline-none focus:ring-2 dark:bg-gray-900 dark:text-white ${
              errors.dueDate
                ? 'border-red-500 focus:ring-red-300'
                : 'border-gray-300 focus:ring-blue-300 dark:border-gray-600'
            }`}
          />
          {errors.dueDate && <div className="mt-1 text-sm text-red-500">{errors.dueDate}</div>}
        </div>

        <div>
          <label
            htmlFor="priority"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-white"
          >
            Task Level
          </label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
          >
            {taskPrioritiesList.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between gap-2">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-green-600 px-5 py-2.5 font-medium text-white transition hover:bg-green-700"
          >
            Update Task
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg bg-gray-200 px-5 py-2.5 font-medium text-gray-800 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
