import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const submitHandler = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      handleLogin(email, password)
      setEmail('')
      setPassword('')
      setIsLoading(false)
    }, 600)
  }

  const inputBase = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'border 0.2s, box-shadow 0.2s',
  }
  const onFocus = (e) => {
    e.target.style.border = '1px solid rgba(16,185,129,0.6)'
    e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.12)'
  }
  const onBlur = (e) => {
    e.target.style.border = '1px solid rgba(255,255,255,0.1)'
    e.target.style.boxShadow = 'none'
  }

  return (
    <div
      className='relative flex h-screen w-screen items-center justify-center overflow-hidden'
      style={{ background: 'linear-gradient(135deg, #0d0d14 0%, #0f1923 60%, #0d0d14 100%)' }}
    >
      {/* Background decorative orbs */}
      <div
        className='float-1 absolute top-1/4 left-[15%] w-80 h-80 rounded-full pointer-events-none'
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />
      <div
        className='float-2 absolute bottom-1/4 right-[15%] w-96 h-96 rounded-full pointer-events-none'
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className='float-3 absolute top-2/3 left-1/3 w-48 h-48 rounded-full pointer-events-none'
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)', filter: 'blur(35px)' }}
      />

      {/* Dot-grid overlay */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.5,
        }}
      />

      {/* Glass card */}
      <div
        className='relative z-10 glass rounded-3xl p-10 w-full max-w-md mx-4'
        style={{ boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)' }}
      >
        {/* Brand */}
        <div className='text-center mb-8'>
          <div
            className='inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4'
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
          >
            <svg width='30' height='30' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <rect x='2' y='3' width='20' height='14' rx='2' />
              <path d='M8 21h8M12 17v4' />
              <path d='M7 8h10M7 12h6' />
            </svg>
          </div>
          <h1 className='text-3xl font-extrabold gradient-text tracking-tight'>WorkFlow EMS</h1>
          <p className='text-slate-500 text-sm mt-1'>Employee Management System</p>
        </div>

        <form onSubmit={submitHandler} className='flex flex-col gap-5'>
          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Email Address</label>
            <input
              id='login-email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type='email'
              placeholder='you@company.com'
              className='w-full py-3 px-4 rounded-xl text-sm text-white outline-none'
              style={inputBase}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>Password</label>
            <input
              id='login-password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type='password'
              placeholder='••••••••'
              className='w-full py-3 px-4 rounded-xl text-sm text-white outline-none'
              style={inputBase}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          </div>

          <button
            id='login-submit'
            type='submit'
            disabled={isLoading}
            className='btn-gradient w-full py-3.5 rounded-xl text-white font-semibold text-sm mt-1 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed'
          >
            {isLoading ? (
              <>
                <svg className='spin w-4 h-4' fill='none' viewBox='0 0 24 24'>
                  <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                  <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v8H4z' />
                </svg>
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M5 12h14M12 5l7 7-7 7' />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div
          className='mt-6 rounded-xl p-3 text-center'
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className='text-xs text-slate-500'>
            <span className='text-slate-400 font-medium'>Admin:</span> admin@me.com ·{' '}
            <span className='text-slate-400 font-medium'>Employee:</span> r@r.com · Pass: <span className='text-slate-400'>123</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
