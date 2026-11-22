import {ProjectForm} from "./components/project/ProjectForm.tsx";
import {IProject} from "./types/project.ts";
import {useEffect, useState} from "react";
import {ProjectList} from "./pages/ProjectList.tsx";
import {ProjectDetails} from "./pages/ProjectDetails.tsx";
import {NewProjectForm} from "./components/project/NewProjectForm.tsx";

//Initialize local storage on app load
const initLocalStorage = () => {
    return JSON.parse(localStorage.getItem("storedProjects") || "[]");
}

export default function App() {
    //Define state for projects to be manipulated by components
    const [projects, setProjects] = useState<IProject[]>(initLocalStorage);

    //State handlers for adding a new project
    const addProject = (project: IProject) => {
        setProjects([...projects, project]);
    }

    //Persist state to local storage on state change
    useEffect(() => {
        localStorage.setItem("storedProjects", JSON.stringify(projects));
        console.log(projects);
    }, [projects]);

    return (
      <>
          <main className="flex flex-col">
              <header>
                  <img src="/logo.png" height={64} className="h-16 m-auto" />
              </header>
              <div className="flex flex-col items-center justify-center">
                  <ProjectList projects={projects}/>
                  <NewProjectForm onSubmit={addProject}/>
              </div>
          </main>
      </>
  );
}
