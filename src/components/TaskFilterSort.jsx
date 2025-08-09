import { useState } from 'react';
import { taskPrioritiesList } from '../constants/taskConfig';

export default function TaskFilterSort({ onFilterSort }) {
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [sortBy, setSortBy] = useState('');

  const handleFilterSort = () => {
    onFilterSort({ status, priority, sortBy });
  };

  return (
    <div className="mb-6 flex flex-col items-center gap-4 rounded-lg bg-white p-4 shadow dark:bg-gray-800 sm:flex-row">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        <option value="All">All Priorities</option>
        {taskPrioritiesList.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        <option value="">No Sorting</option>
        <option value="dueDate">Sort by Due Date</option>
        <option value="duration">Sort by Duration</option>
      </select>

      <button
        onClick={handleFilterSort}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
      >
        Apply
      </button>
    </div>
  );
}
