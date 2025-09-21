import React from 'react'
import { 
  HomeIcon, 
  MessageIcon, 
  TaskIcon, 
  UsersIcon, 
  SettingsIcon,
  AddIcon,
  LightBulbIcon
} from './Icons'

const Sidebar = () => {
  const navItems = [
    { icon: HomeIcon, label: 'Home', active: false },
    { icon: MessageIcon, label: 'Messages', active: false },
    { icon: TaskIcon, label: 'Tasks', active: false },
    { icon: UsersIcon, label: 'Members', active: false },
    { icon: SettingsIcon, label: 'Settings', active: false }
  ]

  const projects = [
    { name: 'Mobile App', color: '#7AC555', active: true },
    { name: 'Website Redesign', color: '#FFA500', active: false },
    { name: 'Design System', color: '#E4CCFD', active: false },
    { name: 'Wireframes', color: '#76A5EA', active: false }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2h4v4H2V2zm0 6h4v4H2V8zm6-6h4v4H8V2zm0 6h4v4H8V8z" fill="white"/>
          </svg>
        </div>
        <h1 className="sidebar-title">Project M.</h1>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, index) => (
          <div key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
            <item.icon className="nav-icon" />
            <span className="nav-text">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="nav-divider"></div>

      <div className="projects-section">
        <div className="projects-header">
          <span className="projects-title">my projects</span>
          <AddIcon className="add-project" />
        </div>
        
        {projects.map((project, index) => (
          <div key={index} className={`project-item ${project.active ? 'active' : ''}`}>
            <div 
              className="project-dot" 
              style={{ backgroundColor: project.color }}
            ></div>
            <span className="project-name">{project.name}</span>
            {project.active && <span className="project-menu">. . .</span>}
          </div>
        ))}
      </div>

      <div className="thoughts-section">
        <div className="thoughts-icon">
          <LightBulbIcon />
        </div>
        <h3 className="thoughts-title">Thoughts Time</h3>
        <p className="thoughts-text">
          We don't have any notice for you, till then you can share your thoughts with your peers.
        </p>
        <input 
          type="text" 
          placeholder="Write a message" 
          className="thoughts-input"
        />
      </div>
    </aside>
  )
}

export default Sidebar
