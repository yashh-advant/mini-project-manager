import React, { useRef } from 'react'
import NoTasks from './NoTasks'

function Project({ projectDetails, classList, handleDeleteTask, addTask, deleteProject }) {


    const taskRef = useRef()

    if (!projectDetails) {
        return (
            <NoTasks classList={classList} />
        )
    }

    const { name, description, due_date, tasks } = projectDetails

    return (
        <div className={`p-6 flex-1 bg-neutral-900 text-neutral-100 h-screen col-span-9`}>

            <div className="mb-6 border-b border-neutral-700 pb-4">
                <div className="flex items-start justify-between mb-2">
                    <h1 className="text-2xl font-bold">
                        {name}
                    </h1>

                    <button onClick={() => deleteProject(name)} className="text-sm text-red-400 hover:text-red-500 transition">
                        Delete Project
                    </button>
                </div>

                <p className="text-neutral-400 mb-1">
                    {description}
                </p>
                <p className="text-sm text-neutral-500">
                    Due Date: <span className="font-medium text-neutral-300">{due_date}</span>
                </p>
            </div>


            <div>
                <h3 className="text-lg font-semibold mb-3">
                    Tasks
                </h3>

                <div className="flex items-center gap-3 mb-6">
                    <input ref={taskRef}
                        type="text"
                        placeholder="Add task name"
                        className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button onClick={() => addTask(name, taskRef.current.value)} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium text-white">
                        Add Task
                    </button>
                </div>


                {!tasks.length && (
                    <p className="text-neutral-500">No tasks added yet.</p>
                )}



                <ul className="space-y-3">
                    {tasks.map((task, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2"
                        >
                            <span className="text-neutral-200">
                                {task.task_name}
                            </span>

                            <button className="text-sm text-red-400 hover:text-red-500 transition" onClick={() => handleDeleteTask(name, task.task_name)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Project
