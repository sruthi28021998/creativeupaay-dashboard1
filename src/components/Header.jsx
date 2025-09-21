import React from 'react'
import { 
  ArrowLeftIcon, 
  ShareIcon, 
  PlayIcon, 
  MenuIcon, 
  CalendarIcon, 
  MessageQuestionIcon, 
  NotificationIcon 
} from './Icons'

const Header = () => {
  return (
    <header className="main-header">
      <div className="header-left">
        <ArrowLeftIcon className="back-button" />
        <h1 className="page-title">Mobile App</h1>
        
        <div className="header-actions">
          <button className="action-button">
            <ShareIcon />
            Share
          </button>
          <div style={{ width: '1px', height: '28px', backgroundColor: '#787486' }}></div>
          <button className="action-button primary">
            <PlayIcon />
          </button>
          <button className="action-button">
            <MenuIcon />
          </button>
        </div>
      </div>

      <div className="header-icons">
        <CalendarIcon className="header-icon" />
        <MessageQuestionIcon className="header-icon" />
        <div className="header-icon">
          <NotificationIcon />
          <div className="notification-dot"></div>
        </div>
      </div>

      <div className="user-profile">
        <div className="user-info">
          <div className="user-name">Palak Jain</div>
          <div className="user-location">Rajathan, India</div>
        </div>
        <img 
          src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/Ow1UjkzJZQ.png" 
          alt="User Avatar" 
          className="user-avatar"
        />
        <svg className="dropdown-arrow" viewBox="0 0 18 18" fill="none">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </header>
  )
}

export default Header
