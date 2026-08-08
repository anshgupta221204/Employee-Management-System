import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../Tasklist/TaskList'

const EmployeeDashboard = (props) => {
  return (
    <div
      className='min-h-screen flex flex-col'
      style={{ background: 'linear-gradient(135deg, #0d0d14 0%, #0f1923 60%, #0d0d14 100%)' }}
    >
      {/* Sticky header */}
      <div
        className='sticky top-0 z-20 px-8 pt-7 pb-4'
        style={{ background: 'rgba(13,13,20,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <Header changeUser={props.changeUser} data={props.data} />
      </div>

      <div className='flex-1 px-8 pb-10 overflow-hidden flex flex-col'>
        {/* Stat cards */}
        <TaskListNumber data={props.data} />

        {/* Task list section */}
        <div className='mt-8 flex-1 overflow-hidden flex flex-col'>
          <div className='flex items-center justify-between mb-3'>
            <h3 className='text-sm font-semibold text-slate-300'>My Tasks</h3>
            <span className='text-xs text-slate-600 font-medium'>
              {props.data.tasks.length} task{props.data.tasks.length !== 1 ? 's' : ''} total
            </span>
          </div>
          <TaskList data={props.data} />
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard
