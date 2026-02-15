import React from 'react'

function SideBar({ projectNameList, setToActive, onSelectProject,onAddProjectClick }) {

  return (
    <aside className={`h-screen bg-neutral-900 border-r border-neutral-800 p-5 col-span-3`}>

      <h2 className="text-lg font-semibold text-neutral-200 mb-4">
        Your Projects
      </h2>

      <button onClick={onAddProjectClick} className="w-full mb-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium text-white">
        + Add Project
      </button>

      {projectNameList.length === 0 && (
        <p className="text-sm text-neutral-500">
          No projects yet
        </p>
      )}

      <ul className="space-y-1">
        {projectNameList?.map((projectName, index) => (
          <li
            key={index}
            onClick={() => onSelectProject(projectName)}
            className={`cursor-pointer rounded-md px-3 py-2 text-sm transition
              ${
                projectName === setToActive
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
              }
            `}
          >
            {projectName}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default SideBar
