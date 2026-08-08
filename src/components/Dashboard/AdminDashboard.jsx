import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

const AdminDashboard = (props) => {
  return (
    <div
      className='min-h-screen w-full overflow-y-auto'
      style={{ background: 'linear-gradient(135deg, #0d0d14 0%, #0f1923 60%, #0d0d14 100%)' }}
    >
      {/* Sticky top bar */}
      <div
        className='sticky top-0 z-20 px-8 pt-7 pb-4'
        style={{ background: 'rgba(13,13,20,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <Header changeUser={props.changeUser} />
      </div>

      <div className='px-8 pb-10'>
        {/* Page title */}
        <div className='flex items-center gap-3 mt-6 mb-1'>
          <div
            className='w-1.5 h-8 rounded-full flex-shrink-0'
            style={{ background: 'linear-gradient(to bottom, #10b981, #6366f1)' }}
          />
          <div>
            <h2 className='text-xl font-bold text-white'>Admin Dashboard</h2>
            <p className='text-slate-500 text-xs'>Manage tasks · Monitor employee performance</p>
          </div>
        </div>

        <CreateTask />

        <div className='mt-6'>
          <div className='flex items-center gap-2 mb-1'>
            <h3 className='text-sm font-semibold text-slate-300'>Team Overview</h3>
            <span
              className='text-xs px-2 py-0.5 rounded-full text-slate-500'
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              All Employees
            </span>
          </div>
          <AllTask />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
