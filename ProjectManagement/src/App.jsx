import { useState } from "react";

import SideBar from "./components/sideBar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/noProjectSelected";

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectId: undefined,
    project: []
  });
  function handleProjectSelect() {
    setProjectState(prevState => ({
      ...prevState,
      selectedProjectId: null
    }));

  }
  console.log(projectState);
  function handleAddProject(projectData) {
    setProjectState(prevState => {
      const projectId = Math.floor(Math.random() * 10);
      const newProject = {
        ...projectData,
        id: projectId
      }
      return {
        ...prevState,
          selectedProjectId:undefined,
        project: [...prevState.project, newProject]
      

      }
    });

  }


  let content;
  if (projectState.selectedProjectId === undefined) {
    content = <NoProjectSelected onSelectedProject={handleProjectSelect} />
  } else if (projectState.selectedProjectId === null) {
    content = <NewProject onAdd={handleAddProject} />
  }
  return (


    <>


      <main className="h-screen flex gap-8 w-full ">
        <SideBar onSelectedProject={handleProjectSelect} projects={projectState.project}/>
        {content}

      </main>
    </>
  );
};


export default App;
