import React from 'react'
import { MessageIcon, FolderIcon } from './Icons'

const TaskCard = ({ task }) => {
  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'low': return 'priority-low'
      case 'high': return 'priority-high'
      case 'completed': return 'priority-completed'
      default: return 'priority-low'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'low': return 'Low'
      case 'high': return 'High'
      case 'completed': return 'Completed'
      default: return 'Low'
    }
  }

  return (
    <div className={`task-card ${task.special === 'research' ? 'research-card' : ''}`}>
      <div className="task-header">
        <div className={`task-priority ${getPriorityClass(task.priority)}`}>
          {getPriorityText(task.priority)}
        </div>
        <div className="task-menu">. . .</div>
      </div>
      
      <h3 className="task-title">{task.title}</h3>
      <p className="task-description">{task.description}</p>
      
      <div className="task-footer">
        <div className="task-assignees">
          {task.assignees.map((avatar, index) => (
            <img 
              key={index}
              src={avatar} 
              alt={`Assignee ${index + 1}`} 
              className="task-avatar"
            />
          ))}
        </div>
        
        <div className="task-stats">
          <div className="task-stat">
            <MessageIcon className="stat-icon" />
            {task.comments} comments
          </div>
          <div className="task-stat">
            <FolderIcon className="stat-icon" />
            {task.files} files
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskCard
