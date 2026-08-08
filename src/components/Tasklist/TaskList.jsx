import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
  return (
    <div
      id='tasklist'
      className='h-[55%] overflow-x-auto flex items-center justify-start gap-4 py-5 flex-nowrap w-full mt-6'
    >
      {data.tasks.map((elem, idx) => {
        // newTask checked FIRST — newly assigned tasks that haven't been accepted yet
        if (elem.newTask && !elem.active && !elem.completed && !elem.failed) {
          return <NewTask key={idx} data={elem} />
        }
        if (elem.active) {
          return <AcceptTask key={idx} data={elem} />
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        return null
      })}
    </div>
  )
}

export default TaskList
