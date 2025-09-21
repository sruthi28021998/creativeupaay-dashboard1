import React from 'react'
import { AddIcon } from './Icons'

const TeamSection = () => {
  const teamMembers = [
    "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/TothjrynFk.png",
    "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/ECNBQ1S4oj.png",
    "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/pam7VrBn9g.png",
    "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/z4vBScVhua.png"
  ]

  return (
    <div className="team-section">
      <div className="team-avatars">
        {teamMembers.map((avatar, index) => (
          <img 
            key={index}
            src={avatar} 
            alt={`Team member ${index + 1}`} 
            className="team-avatar"
          />
        ))}
        <div className="more-members">+2</div>
      </div>
      
      <div className="invite-button">
        <div className="invite-icon">
          <AddIcon />
        </div>
        Invite
      </div>
    </div>
  )
}

export default TeamSection
