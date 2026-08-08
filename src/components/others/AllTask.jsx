import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const cols = ['Employee', 'New', 'Active', 'Completed', 'Failed']

const badge = (value, color, bg) => (
  <span
    className='text-sm font-bold px-2.5 py-0.5 rounded-lg inline-block'
    style={{ color, background: bg }}
  >
    {value}
  </span>
)

const AllTask = () => {
  const authData = useContext(AuthContext)

  return (
    <div className='glass rounded-2xl overflow-hidden mt-4'>
      {/* Table header */}
      <div
        className='grid grid-cols-5 px-5 py-3'
        style={{ background: 'rgba(16,185,129,0.07)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {cols.map((h) => (
          <p key={h} className='text-xs font-semibold text-slate-500 uppercase tracking-widest'>
            {h}
          </p>
        ))}
      </div>

      {/* Rows */}
      <div className='max-h-52 overflow-y-auto divide-y' style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        {authData.employees.map((elem, idx) => (
          <div
            key={idx}
            className='grid grid-cols-5 items-center px-5 py-3 transition-colors duration-150'
            style={{ '--hover-bg': 'rgba(255,255,255,0.04)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            {/* Name */}
            <div className='flex items-center gap-2.5'>
              <div
                className='w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0'
                style={{ background: 'linear-gradient(135deg, #10b981, #6366f1)' }}
              >
                {elem.firstname.charAt(0)}
              </div>
              <span className='text-sm font-medium text-slate-200'>{elem.firstname}</span>
            </div>

            {badge(elem.taskNumber.newTask, '#a5b4fc', 'rgba(99,102,241,0.15)')}
            {badge(elem.taskNumber.active,  '#fcd34d', 'rgba(245,158,11,0.15)')}
            {badge(elem.taskNumber.completed,'#6ee7b7','rgba(16,185,129,0.15)')}
            {badge(elem.taskNumber.failed,  '#fca5a5','rgba(239,68,68,0.15)')}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllTask
