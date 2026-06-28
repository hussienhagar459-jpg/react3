import React, { useState, useEffect } from 'react';
import TodoForm from '../components/todo/TodoForm';
import TodoList from '../components/todo/TodoList';
import { Icon } from '@iconify/react';

const Todo = () => {
  // Load tasks from localStorage or set empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [];
    }
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 pt-32">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-primary p-8 text-white flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Icon icon="ph:check-square-offset-fill" />
                My Tasks
              </h1>
              <p className="text-primary-foreground opacity-90">
                {tasks.length} total, {completedCount} completed
              </p>
            </div>
            
            <div className="text-right">
              {completedCount > 0 && (
                <button 
                  onClick={clearCompleted}
                  className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Icon icon="ph:broom-bold" />
                  Clear Completed
                </button>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="p-8">
            <TodoForm addTask={addTask} />
            
            <div className="mt-8">
              <TodoList 
                tasks={tasks} 
                toggleTask={toggleTask} 
                deleteTask={deleteTask} 
              />
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Todo;
