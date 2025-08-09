import { CalendarDays, CheckCircle, Circle, Clock, Pencil } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import * as Tooltip from '@radix-ui/react-tooltip';

export default function TaskCard({ task, setEditingTask, selectedTasks, setSelectedTasks }) {
  const { dispatch } = useTasks();

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_STATUS', payload: task.id });
  };

  const isCompleted = task.status === 'Completed';

  return (
    <div className="relative cursor-pointer rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-transform duration-300 hover:z-10 hover:scale-y-105 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xl font-bold text-black dark:text-white">{task.title}</h3>

        <div className="flex gap-2">
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                onClick={() => setEditingTask(task)}
                className="rounded p-1 text-blue-400 transition hover:bg-blue-600/20 hover:text-blue-500"
              >
                <Pencil size={18} />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Content
              side="top"
              align="center"
              className="rounded bg-gray-800 px-2 py-1 text-sm text-white shadow-md"
            >
              Edit Task
              <Tooltip.Arrow className="fill-gray-800" />
            </Tooltip.Content>
          </Tooltip.Root>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <input
                type="checkbox"
                checked={selectedTasks.includes(task.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedTasks((prev) => [...prev, task.id]);
                  } else {
                    setSelectedTasks((prev) => prev.filter((id) => id !== task.id));
                  }
                }}
                className="cursor-pointer"
              />
            </Tooltip.Trigger>
            <Tooltip.Content
              side="top"
              align="center"
              className="rounded bg-gray-800 px-2 py-1 text-sm text-white shadow-md"
            >
              Select for delete
              <Tooltip.Arrow className="fill-gray-800" />
            </Tooltip.Content>
          </Tooltip.Root>
        </div>
      </div>

      <div className="mb-1 flex items-center text-sm text-black dark:text-gray-300">
        <Clock size={16} className="mr-1" />
        Duration: {task.duration} min
      </div>

      <p className="mb-3 text-sm text-black dark:text-gray-300">{task.description}</p>

      <div className="mb-5 flex items-center text-sm text-black dark:text-gray-300">
        <CalendarDays size={16} className="mr-1" />
        Due: {task.dueDate}
      </div>

      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={handleToggle}
          title="Toggle Status"
          className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium shadow transition ${
            isCompleted
              ? 'bg-green-600 text-white hover:bg-green-500'
              : 'bg-yellow-500 text-black hover:bg-yellow-400'
          }`}
        >
          {isCompleted ? <CheckCircle size={14} /> : <Circle size={14} />}
          {task.status}
        </button>

        <span className="rounded-full bg-purple-600 px-3 py-1.5 text-xs font-semibold text-black shadow dark:text-white">
          {task.priority}
        </span>
      </div>
    </div>
  );
}
