import React from 'react'

const NewTask = ({ data }) => {
  return (
    <div
      className='flex-shrink-0 h-full w-[280px] p-5 rounded-2xl flex flex-col transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5'
      style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.18), rgba(99,102,241,0.05))',
        border: '1px solid rgba(99,102,241,0.3)',
        boxShadow: '0 8px 32px rgba(99,102,241,0.12)',
      }}
    >
      {/* Top row: category badge + date */}
      <div className='flex justify-between items-center'>
        <span
          className='text-xs font-semibold px-2.5 py-1 rounded-lg'
          style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}
        >
          {data.category}
        </span>
        <span className='text-xs text-slate-500'>{data.date}</span>
      </div>

      {/* Status pill */}
      <div className='mt-2'>
        <span
          className='text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full'
          style={{ color: '#818cf8', background: 'rgba(99,102,241,0.1)' }}
        >
          ✦ New Task
        </span>
      </div>

      <h2 className='mt-3 text-base font-bold text-white leading-snug'>{data.title}</h2>
      <p className='text-xs text-slate-400 mt-2 leading-relaxed flex-1'>{data.description}</p>

      <button
        className='mt-5 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95'
        style={{
          background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
          boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
        }}
      >
        Accept Task →
      </button>
    </div>
  )
}

export default NewTask
