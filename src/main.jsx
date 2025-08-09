import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { TaskProvider } from './context/TaskContext';
import { Toaster } from 'react-hot-toast';
import * as Tooltip from '@radix-ui/react-tooltip';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Tooltip.Provider delayDuration={200}>
      <TaskProvider>
        <App />
        <Toaster position="bottom-center" toastOptions={{ duration: 3000 }} />
      </TaskProvider>
    </Tooltip.Provider>
  </React.StrictMode>
);
