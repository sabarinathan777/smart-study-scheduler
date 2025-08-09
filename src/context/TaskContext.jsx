/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadTasks, saveTasks } from '../hooks/useLocalStorage.js';

const TaskContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, action.payload];
    case 'DELETE_MULTIPLE_TASKS':
      return state.filter((task) => !action.payload.includes(task.id));
    case 'EDIT_TASK':
      return state.map((task) => (task.id === action.payload.id ? action.payload : task));
    case 'TOGGLE_STATUS':
      return state.map((task) =>
        task.id === action.payload
          ? {
              ...task,
              status: task.status === 'Pending' ? 'Completed' : 'Pending',
            }
          : task
      );
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(reducer, loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  return <TaskContext.Provider value={{ tasks, dispatch }}>{children}</TaskContext.Provider>;
}

export const useTasks = () => useContext(TaskContext);
