import React from 'react'

const Header = (props) => {
  const username = props.data ? props.data.firstname : 'Admin'
  const initial = username.charAt(0).toUpperCase()

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
  }

  return (
    <div className='flex items-center justify-between py-2'>
      {/* Left: avatar + greeting */}
      <div className='flex items-center gap-4'>
        <div
          className='w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 select-none'
          style={{ background: 'linear-gradient(135deg, #10b981, #6366f1)', boxShadow: '0 4px 20px rgba(16,185,129,0.3)' }}
        >
          {initial}
        </div>
        <div>
          <p className='text-slate-500 text-xs font-medium uppercase tracking-wider'>Welcome back</p>
          <h1 className='text-2xl font-bold text-white leading-tight'>
            {username} <span className='wave'>👋</span>
          </h1>
        </div>
      </div>

      {/* Right: logout */}
      <button
        id='logout-btn'
        onClick={logOutUser}
        className='flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-red-400 transition-all duration-200 hover:scale-105 hover:text-red-300 active:scale-95'
        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.22)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.1)')}
      >
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4' />
          <polyline points='16 17 21 12 16 7' />
          <line x1='21' y1='12' x2='9' y2='12' />
        </svg>
        Log out
      </button>
    </div>
  )
}

export default Header
