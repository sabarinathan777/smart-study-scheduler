import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { toast } from 'react-hot-toast';
import TaskCard from './TaskCard';
import EditForm from './EditForm';
import DialogModal from '../constants/DialogModal';
import TaskFilterSort from './TaskFilterSort';

export default function TaskList() {
  const { dispatch } = useTasks();
  const { tasks } = useTasks();
  const [editingTask, setEditingTask] = useState(null);
  const [filteredTasks, setFilteredTasks] = useState(tasks);
  const [selectedTasks, setSelectedTasks] = useState([]);

  useEffect(() => {
    setFilteredTasks(tasks);
  }, [tasks]);

  const handleFilterSort = ({ status, priority, sortBy }) => {
    let filtered = [...tasks];

    if (status !== 'All') {
      filtered = filtered.filter((task) => task.status === status);
    }

    if (priority !== 'All') {
      filtered = filtered.filter((task) => task.priority === priority);
    }

    if (sortBy === 'dueDate') {
      filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    }

    if (sortBy === 'duration') {
      filtered.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    }

    setFilteredTasks(filtered);
  };

  const handleDeleteSelected = () => {
    dispatch({ type: 'DELETE_MULTIPLE_TASKS', payload: selectedTasks });
    toast.success('Task Deleted successfully!');
    setSelectedTasks([]);
  };

  if (tasks.length === 0) {
    return (
      <div className="mt-10 text-center text-gray-500">No study tasks yet. Add one above!</div>
    );
  }

  return (
    <>
      <div className="mt-2">
        <TaskFilterSort onFilterSort={handleFilterSort} />
        {selectedTasks.length > 0 && (
          <button
            onClick={handleDeleteSelected}
            className="mt-4 rounded bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
          >
            Delete Selected ({selectedTasks.length})
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            setEditingTask={setEditingTask}
            selectedTasks={selectedTasks}
            setSelectedTasks={setSelectedTasks}
          />
        ))}
      </div>

      <DialogModal isOpen={!!editingTask} onClose={() => setEditingTask(null)}>
        {editingTask && <EditForm task={editingTask} onClose={() => setEditingTask(null)} />}
      </DialogModal>
    </>
  );
}
