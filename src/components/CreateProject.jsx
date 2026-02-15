import React, { useRef } from 'react'

function CreateProject({ createProject, onCancel }) {

    const name = useRef();
    const description = useRef();
    const due_date = useRef();

    return (
        <div className="h-full col-span-9 flex items-center justify-center px-6">
            <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-neutral-200 mb-4">
                    Create New Project
                </h2>

                <div className="space-y-4">
                    <input
                        type="text" required ref={name}
                        placeholder="Project name"
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <textarea
                        placeholder="Project description" required ref={description}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-24"
                    />

                    <input
                        type="date" required ref={due_date}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <div className="flex justify-end gap-3 pt-2">
                        <button onClick={onCancel} className="px-4 py-2 text-sm text-neutral-400 hover:text-neutral-200 transition">
                            Cancel
                        </button>
                        <button onClick={() => {
                            createProject({
                                name: name.current.value,
                                description: description.current.value,
                                due_date: due_date.current.value
                            })
                        }} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium text-white">
                            Create Project
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateProject


