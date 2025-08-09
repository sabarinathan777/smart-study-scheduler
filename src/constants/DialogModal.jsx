import { X } from 'lucide-react';

export default function DialogModal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900">
        <button
          onClick={onClose}
          className="absolute right-0 top-0 m-2 flex h-8 w-8 items-center justify-center rounded-md bg-white text-gray-800 shadow-md transition-transform hover:scale-95 hover:bg-gray-100"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {children}
      </div>
    </div>
  );
}
