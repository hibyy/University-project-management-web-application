import React, { useState } from 'react';
import './TaskList.css';
import { EditTaskIcon, DeleteTaskIcon } from '../icons/projectIcons'; 


export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Task 1fsfdfhgshfdgcsfkjsdfhjsgdfsdgf hjdf', date: '27-04-2025' },
    { id: 2, text: 'Task 2', date: '01-05-2025' },
    { id: 3, text: 'Task 3', date: '26-04-2025' },
    { id: 4, text: 'Task 4', date: '26-04-2025' },

    { id: 5, text: 'Task Done', date: '26-04-2025', isDone: true },
    { id: 6, text: 'Task 6', date: '26-04-2025' },
    { id: 7, text: 'Task 7', date: '26-04-2025' },
    { id: 8, text: 'Task 8', date: '26-04-2025' },
    { id: 9, text: 'Task 9', date: '26-04-2025' },
    { id: 10, text: 'Task 10', date: '26-04-2025' }
  ]);
  const calculateDaysAgo = (taskDate) => {
    const [day, month, year] = taskDate.split('-').map(Number); // split and convert to numbers
    const taskDateObj = new Date(year, month - 1, day); 
    const today = new Date();
  
    const diffTime = today - taskDateObj; // difference in milliseconds
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); // convert ms to days
  
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    return `${diffDays} days ago`;
  };
  

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };


  return (
    <div className="tasks-container">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`task-item ${task.isDone ? 'task-done' : ''}`}
        >
          <div className="task-content">
            <div className="task-text">{task.text}</div>
            <div className="task-date-container">
              <div className="task-date">{task.date}</div>
              <div className="days-ago">{calculateDaysAgo(task.date)}</div>
            </div>
          </div>
          
          <div className="task-actions">
          <button className="icon edit-icon">
             <EditTaskIcon />
                </button>
                <button 
                    className="icon delete-icon" 
                    onClick={() => handleDelete(task.id)}
                >
                    <DeleteTaskIcon />
                </button>
          </div>
        </div>
      ))}
    <div style={{ marginBottom: '20rem' }}/>

    </div>
  );
}