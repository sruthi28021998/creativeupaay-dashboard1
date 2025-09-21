import React from 'react'
import TaskCard from './TaskCard'
import { AddIcon } from './Icons'

const KanbanBoard = () => {
  const columns = [
    {
      title: 'To Do',
      color: '#5030E5',
      count: 4,
      tasks: [
        {
          id: 1,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/XPKZw6aLgR.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/qUnPpWHZM2.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/OeOHZnRhYW.png"
          ],
          comments: 12,
          files: 0
        },
        {
          id: 2,
          title: 'Research',
          description: 'User research helps you to create an optimal product for users.',
          priority: 'high',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/iiguNFZCfw.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/JWfDQiYHdz.png"
          ],
          comments: 10,
          files: 3,
          special: 'research'
        },
        {
          id: 3,
          title: 'Wireframes',
          description: 'Low fidelity wireframes include the most basic content and visuals.',
          priority: 'high',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/MpJdk8x3FS.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/eAt5Vaze3t.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/9rthhymQaB.png"
          ],
          comments: 2,
          files: 0
        }
      ]
    },
    {
      title: 'On Progress',
      color: '#FFA500',
      count: 3,
      tasks: [
        {
          id: 4,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/7nJwobVJXo.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/AgEyjkdRxD.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/y149v65Dky.png"
          ],
          comments: 12,
          files: 0
        },
        {
          id: 5,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/z1YAxv3a5Y.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/keGOjotS28.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/r38ZRJyAbs.png"
          ],
          comments: 12,
          files: 0
        },
        {
          id: 6,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/tSLhT3UaUr.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/s9dRxX2Hcc.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/g1GqKdsUMT.png"
          ],
          comments: 12,
          files: 0
        }
      ]
    },
    {
      title: 'Done',
      color: '#76A5EA',
      count: 2,
      tasks: [
        {
          id: 7,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/md1A8NmLWT.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/DBqNL7UN0v.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/r7pSEvb04t.png"
          ],
          comments: 12,
          files: 0
        },
        {
          id: 8,
          title: 'Brainstorming',
          description: 'Brainstorming brings team members\' diverse experience into play.',
          priority: 'low',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/eaU57Lx8Rz.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/ayUQaU3LZd.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/G1mtjvFTvo.png"
          ],
          comments: 12,
          files: 0
        },
        {
          id: 9,
          title: 'Design System',
          description: 'It just needs to adapt the UI from what you did before',
          priority: 'completed',
          assignees: [
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/de3Y7MsAu1.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/TOyjJPgzHv.png",
            "https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-21/MKDWHGUjyU.png"
          ],
          comments: 12,
          files: 15
        }
      ]
    }
  ]

  return (
    <div className="kanban-board">
      {columns.map((column, index) => (
        <div key={index} className="kanban-column">
          <div className="column-header">
            <div className="column-title">
              <div 
                className="column-dot" 
                style={{ backgroundColor: column.color }}
              ></div>
              <span className="column-name">{column.title}</span>
              <div className="column-count">{column.count}</div>
            </div>
            <AddIcon className="add-task" />
          </div>
          
          <div className="column-content">
            {column.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default KanbanBoard
