import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import ThemeToggle from './constants/ThemeToggle.jsx';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-300">
      <div className="mx-auto max-w-7xl space-y-6"> 
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📚 Smart Study Scheduler
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              Plan your tasks. Stay focused. Crush goals.
            </p>
          </div>
          <ThemeToggle />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <TaskForm />
          </div>
          <div>
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
