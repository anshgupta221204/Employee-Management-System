import React from 'react'

const statCards = [
  {
    key: 'newTask',
    label: 'New Tasks',
    emoji: '📋',
    gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    glow: 'rgba(99,102,241,0.25)',
    border: 'rgba(99,102,241,0.3)',
    bg: 'rgba(99,102,241,0.08)',
  },
  {
    key: 'active',
    label: 'Active',
    emoji: '⚡',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    glow: 'rgba(245,158,11,0.25)',
    border: 'rgba(245,158,11,0.3)',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    key: 'completed',
    label: 'Completed',
    emoji: '✅',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    glow: 'rgba(16,185,129,0.25)',
    border: 'rgba(16,185,129,0.3)',
    bg: 'rgba(16,185,129,0.08)',
  },
  {
    key: 'failed',
    label: 'Failed',
    emoji: '❌',
    gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
    glow: 'rgba(239,68,68,0.25)',
    border: 'rgba(239,68,68,0.3)',
    bg: 'rgba(239,68,68,0.08)',
  },
]

const TaskListNumber = ({ data }) => {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8'>
      {statCards.map(({ key, label, emoji, gradient, glow, border, bg }) => (
        <div
          key={key}
          className='rounded-2xl p-5 transition-all duration-300 hover:scale-[1.04] hover:-translate-y-1 cursor-default select-none'
          style={{ background: bg, border: `1px solid ${border}`, boxShadow: `0 8px 32px ${glow}` }}
        >
          {/* Icon */}
          <div
            className='w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4'
            style={{ background: gradient }}
          >
            {emoji}
          </div>
          <h2 className='text-4xl font-extrabold text-white leading-none mb-1'>
            {data.taskNumber[key]}
          </h2>
          <p className='text-sm text-slate-400 font-medium'>{label}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskListNumber
