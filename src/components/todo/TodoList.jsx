import React from 'react';
import TodoItem from './TodoItem';
import { Icon } from '@iconify/react';

const TodoList = ({ tasks, toggleTask, deleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 flex flex-col items-center justify-center text-gray-400">
        <Icon icon="ph:clipboard-text-light" className="text-6xl mb-3 opacity-50" />
        <p className="text-lg">Your to-do list is empty!</p>
        <p className="text-sm">Add some tasks above to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {tasks.map((task) => (
        <TodoItem 
          key={task.id} 
          task={task} 
          toggleTask={toggleTask} 
          deleteTask={deleteTask} 
        />
      ))}
    </div>
  );
};

export default TodoList;
