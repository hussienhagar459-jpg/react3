import React, { useState } from 'react';
import { Icon } from '@iconify/react';

const TodoForm = ({ addTask }) => {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim() === '') return;
    addTask(taskText);
    setTaskText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-6">
      <input
        type="text"
        placeholder="Add a new task..."
        className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white text-gray-800 shadow-sm"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-primary hover:bg-pink-700 text-white p-3 rounded-lg transition-colors flex items-center justify-center shadow-md focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        <Icon icon="ph:plus-bold" className="text-xl" />
      </button>
    </form>
  );
};

export default TodoForm;
