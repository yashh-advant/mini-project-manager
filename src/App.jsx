/* eslint-disable no-unused-vars */
import { useState } from 'react'
import PROJECTS from './utils/project-sample'
import SideBar from './components/SideBar'
import Project from './components/Project'
import CreateProject from './components/CreateProject'

function App() {

  const [projectData, setProjectData] = useState(PROJECTS)
  const [selectedProjectName, setSelectedProjectName] = useState("")
  const projectNames = projectData.map(project => project.name)
  const projectDetails = projectData.find(project => project.name == selectedProjectName)
  const [showCreateProjectForm, setShowCreateProjectForm] = useState(false)

  const STATIC_VALUE = 10

  const handleSelectProject = (name) => {
    setSelectedProjectName(name);
  }

  const handleAddTask = (projectName, taskName) => {
    setProjectData(prev => {
      const updatedProjectData = prev.map(project =>
        project.name == projectName ?
          { ...project, tasks: [...project.tasks, { task_name: taskName }] } :
          project
      )
      return updatedProjectData;
    }
    )
  }

  const handleDeleteTask = (projectName, taskName) => {
    setProjectData(prev => {
      const updatedProjectData = prev.map(project =>
        project.name == projectName ?
          { ...project, tasks: project.tasks.filter(task => task.task_name != taskName) } :
          project
      )
      return updatedProjectData;
    }
    )

  }

  const handleDeleteProject = (projectName) => {
    setProjectData(prev => {
      const updatedProjectData = prev.filter(project => project.name != projectName)
      return updatedProjectData
    }
    )
  }

  const handleCreateProject = (projectDetails) => {
    setProjectData(prev => [...prev,
    {
      name: projectDetails.name,
      description: projectDetails.description,
      due_date: projectDetails.due_date,
      tasks: []
    }
    ])

    setShowCreateProjectForm(false)
    setSelectedProjectName(projectDetails.name)
  }

  const handleShowProjectCreateFrom = () => {
    setShowCreateProjectForm(true)
  }

  const closeProjectForm = () => {
    setShowCreateProjectForm(false)
  }

  return (
    <>
      <div className='grid grid-cols-12 gap-2'>
        <SideBar
          projectNameList={projectNames}
          setToActive={selectedProjectName}
          onSelectProject={handleSelectProject}
          onAddProjectClick={handleShowProjectCreateFrom} />

        {showCreateProjectForm
          ?
          <CreateProject createProject={handleCreateProject} onCancel={closeProjectForm} /> :
          <Project
            handleDeleteTask={handleDeleteTask}
            addTask={handleAddTask}
            projectDetails={projectDetails}
            deleteProject={handleDeleteProject}
            createNewProject={showCreateProjectForm} />
        }

      </div>
    </>
  )
}

export default App
