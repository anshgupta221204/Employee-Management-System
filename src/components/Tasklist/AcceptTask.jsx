import React from 'react'

const AcceptTask = ({ data }) => {
  return (
    <div
      className='flex-shrink-0 h-full w-[280px] p-5 rounded-2xl flex flex-col transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5'
      style={{
        background: 'linear-gradient(135deg, rgba(245,158,11,0.18), rgba(245,158,11,0.05))',
        border: '1px solid rgba(245,158,11,0.3)',
        boxShadow: '0 8px 32px rgba(245,158,11,0.12)',
      }}
    >
      {/* Top row */}
      <div className='flex justify-between items-center'>
        <span
          className='text-xs font-semibold px-2.5 py-1 rounded-lg'
          style={{ background: 'rgba(245,158,11,0.2)', color: '#fcd34d' }}
        >
          {data.category}
        </span>
        <span className='text-xs text-slate-500'>{data.date}</span>
      </div>

      {/* Status pill */}
      <div className='mt-2'>
        <span
          className='text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full'
          style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.1)' }}
        >
          ⚡ In Progress
        </span>
      </div>

      <h2 className='mt-3 text-base font-bold text-white leading-snug'>{data.title}</h2>
      <p className='text-xs text-slate-400 mt-2 leading-relaxed flex-1'>{data.description}</p>

      <div className='flex gap-2 mt-5'>
        <button
          className='flex-1 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95'
          style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            boxShadow: '0 4px 14px rgba(16,185,129,0.3)',
          }}
        >
          ✓ Complete
        </button>
        <button
          className='flex-1 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95'
          style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            boxShadow: '0 4px 14px rgba(239,68,68,0.3)',
          }}
        >
          ✗ Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask
