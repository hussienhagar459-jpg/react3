import React from 'react';
import { Icon } from '@iconify/react';

const TodoItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className={`flex items-center justify-between p-4 mb-3 rounded-lg border transition-all ${task.completed ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200 shadow-sm hover:shadow-md'}`}>
      
      <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => toggleTask(task.id)}>
        <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-primary border-primary text-white' : 'border-gray-300 text-transparent hover:border-primary'}`}>
          <Icon icon="ph:check-bold" className="text-sm" />
        </button>
        
        <span className={`text-lg transition-all ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {task.text}
        </span>
      </div>

      <button 
        onClick={() => deleteTask(task.id)}
        className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-md hover:bg-red-50"
        title="Delete task"
      >
        <Icon icon="ph:trash-bold" className="text-xl" />
      </button>
    </div>
  );
};

export default TodoItem;
