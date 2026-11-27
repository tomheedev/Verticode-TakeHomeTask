import {useEffect, useState} from "react";
import {ProjectList} from "./pages/ProjectList.tsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {ProjectDetails} from "./pages/ProjectDetails.tsx";
import AppContext, {IAppContext} from "./models/AppContext.ts";
import {IProject} from "./models/projectSchema.ts";
import {ProjectDashboard} from "./components/project/ProjectDashboard.tsx";

//Initialize local storage on app load
const initLocalStorage = () => {
    return JSON.parse(localStorage.getItem("storedProjects") || "[]");
}

export default function App() {
    //Define state for projects to be manipulated by components
    const [projects, setProjects] = useState<IProject[]>(initLocalStorage);
    const [selectedProject, setSelectedProject] = useState<IProject | undefined>(undefined);

    //State handlers for adding a new project
    const addProject = (project: IProject) => {
        setProjects([...projects, project]);
    }
    const selectProject = (id: string | undefined) => {
        setSelectedProject(projects.find(project => project.id === id));
    }

    //Persist state to local storage on state change
    useEffect(() => {
        localStorage.setItem("storedProjects", JSON.stringify(projects));
        console.log(projects);
    }, [projects]);

    //Context avoids prop drilling for callbacks and global arguments
    const appContext: IAppContext = {
        projects,
        addProject: addProject,
        selectProject: selectProject,
        selectedProject: selectedProject,
    }

    return (
        <AppContext.Provider value={appContext}>
            <BrowserRouter>
                <main className="flex flex-col">
                    <div className="p-2 top-0 position-sticky bg-white">
                        <img src="/logo.png" className="h-16 m-auto" />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <Routes>
                            <Route path="/" element={<ProjectList/>}/>
                            <Route path="/details" element={<ProjectDetails/>}/>
                            <Route path="/dashboard" element={<ProjectDashboard/>}/>
                        </Routes>
                    </div>
                </main>
            </BrowserRouter>
        </AppContext.Provider>
  );
}
