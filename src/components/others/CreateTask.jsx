import React, { useState } from 'react'

const CreateTask = () => {
  const [taskTitle, settaskTitle] = useState('')
  const [taskDescription, settaskDescription] = useState('')
  const [taskDate, settaskDate] = useState('')
  const [assignto, setassignto] = useState('')
  const [category, setcategory] = useState('')
  const [success, setSuccess] = useState(false)

  const submitHandler = (e) => {
    e.preventDefault()

    // Build task object inline — avoids stale useState closure bug
    const task = {
      title: taskTitle,
      description: taskDescription,
      date: taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    }

    const data = JSON.parse(localStorage.getItem('employees'))
    data.forEach((elem) => {
      if (assignto.trim().toLowerCase() === elem.firstname.toLowerCase()) {
        elem.tasks.push(task)         // fixed: was elem.task (typo)
        elem.taskNumber.newTask += 1  // keep count in sync
      }
    })
    localStorage.setItem('employees', JSON.stringify(data))

    // Reset
    settaskTitle('')
    settaskDescription('')
    setassignto('')
    setcategory('')
    settaskDate('')

    // Flash success
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2500)
  }

  const inputBase = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'border 0.2s, box-shadow 0.2s',
  }
  const onFocus = (e) => {
    e.target.style.border = '1px solid rgba(16,185,129,0.55)'
    e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.1)'
  }
  const onBlur = (e) => {
    e.target.style.border = '1px solid rgba(255,255,255,0.1)'
    e.target.style.boxShadow = 'none'
  }

  const inputClass = 'w-full py-2.5 px-3 rounded-xl text-sm text-white outline-none'

  return (
    <div className='glass rounded-2xl p-6 mt-6'>
      {/* Section header */}
      <div className='flex items-center gap-3 mb-5'>
        <div
          className='w-1.5 h-7 rounded-full flex-shrink-0'
          style={{ background: 'linear-gradient(to bottom, #10b981, #6366f1)' }}
        />
        <div>
          <h2 className='text-lg font-bold text-white leading-tight'>Assign New Task</h2>
          <p className='text-xs text-slate-500'>Fill in the details and assign to an employee</p>
        </div>
        {success && (
          <span
            className='ml-auto text-xs font-semibold px-3 py-1.5 rounded-lg'
            style={{ background: 'rgba(16,185,129,0.15)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.3)' }}
          >
            ✓ Task assigned!
          </span>
        )}
      </div>

      <form onSubmit={submitHandler} className='flex flex-wrap gap-5 items-start'>
        {/* Left: 2×2 grid of inputs */}
        <div className='flex-1 min-w-[260px] grid grid-cols-2 gap-4'>
          <div>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block'>Task Title</label>
            <input
              id='task-title'
              value={taskTitle}
              onChange={(e) => settaskTitle(e.target.value)}
              className={inputClass}
              style={inputBase}
              onFocus={onFocus}
              onBlur={onBlur}
              type='text'
              placeholder='e.g. Design UI'
              required
            />
          </div>

          <div>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block'>Due Date</label>
            <input
              id='task-date'
              value={taskDate}
              onChange={(e) => settaskDate(e.target.value)}
              className={inputClass}
              style={{ ...inputBase, colorScheme: 'dark' }}
              onFocus={onFocus}
              onBlur={onBlur}
              type='date'
              required
            />
          </div>

          <div>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block'>Assign To</label>
            <input
              id='task-assignto'
              value={assignto}
              onChange={(e) => setassignto(e.target.value)}
              className={inputClass}
              style={inputBase}
              onFocus={onFocus}
              onBlur={onBlur}
              type='text'
              placeholder='Employee first name'
              required
            />
          </div>

          <div>
            <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block'>Category</label>
            <input
              id='task-category'
              value={category}
              onChange={(e) => setcategory(e.target.value)}
              className={inputClass}
              style={inputBase}
              onFocus={onFocus}
              onBlur={onBlur}
              type='text'
              placeholder='Design, Dev…'
              required
            />
          </div>
        </div>

        {/* Right: textarea + submit */}
        <div className='flex-1 min-w-[200px] flex flex-col'>
          <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block'>Description</label>
          <textarea
            id='task-description'
            value={taskDescription}
            onChange={(e) => settaskDescription(e.target.value)}
            className='flex-1 min-h-[108px] py-3 px-3 rounded-xl text-sm text-white outline-none resize-none'
            style={inputBase}
            onFocus={onFocus}
            onBlur={onBlur}
            placeholder='Describe the task in detail…'
            required
          />
          <button
            id='task-submit'
            type='submit'
            className='btn-gradient mt-4 py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2'
          >
            <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
              <line x1='12' y1='5' x2='12' y2='19' />
              <line x1='5' y1='12' x2='19' y2='12' />
            </svg>
            Assign Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
