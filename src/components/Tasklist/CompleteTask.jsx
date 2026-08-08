import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div
      className='flex-shrink-0 h-full w-[280px] p-5 rounded-2xl flex flex-col transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5'
      style={{
        background: 'linear-gradient(135deg, rgba(16,185,129,0.18), rgba(16,185,129,0.05))',
        border: '1px solid rgba(16,185,129,0.3)',
        boxShadow: '0 8px 32px rgba(16,185,129,0.12)',
      }}
    >
      {/* Top row */}
      <div className='flex justify-between items-center'>
        <span
          className='text-xs font-semibold px-2.5 py-1 rounded-lg'
          style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7' }}
        >
          {data.category}
        </span>
        <span className='text-xs text-slate-500'>{data.date}</span>
      </div>

      {/* Status pill */}
      <div className='mt-2'>
        <span
          className='text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full'
          style={{ color: '#10b981', background: 'rgba(16,185,129,0.1)' }}
        >
          ✅ Completed
        </span>
      </div>

      <h2 className='mt-3 text-base font-bold text-white leading-snug'>{data.title}</h2>
      <p className='text-xs text-slate-400 mt-2 leading-relaxed flex-1'>{data.description}</p>

      <div
        className='mt-5 w-full py-2.5 rounded-xl text-sm font-semibold text-center select-none'
        style={{
          background: 'rgba(16,185,129,0.1)',
          border: '1px solid rgba(16,185,129,0.3)',
          color: '#6ee7b7',
        }}
      >
        ✓ Task Completed
      </div>
    </div>
  )
}

export default CompleteTask
