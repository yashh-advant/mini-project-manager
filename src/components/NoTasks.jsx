import React from 'react'

function NoTasks({createNewProject}) {

    if(createNewProject){
        return <>
            
        </>
    }

  return (
    <div className={`h-full col-span-9 flex flex-col items-center justify-center text-center px-6`}>
      <h2 className="text-2xl font-semibold text-neutral-200 mb-2">
        No Task Selected
      </h2>
      <p className="text-neutral-400 mb-4 max-w-sm">
        Select a project from the sidebar to view its tasks, or add a new task to get started.
      </p>
      <span className="text-sm text-neutral-500">
        Your tasks will appear here
      </span>
    </div>
  )
}

export default NoTasks
