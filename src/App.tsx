import {useEffect, useState} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import AppContext, {IAppContext} from "./models/AppContext.ts";
import {IProject} from "./models/Project.ts";
import {ProjectDashboard} from "./pages/ProjectDashboard.tsx";

//Initialize local storage on app load
const initLocalStorage = () => {
    return JSON.parse(localStorage.getItem("storedProjects") || "[]");
}

export default function App() {
    const [projects, setProjects] = useState<IProject[]>(initLocalStorage);

    //State handlers for adding and selecting projects
    const addProject = (project: IProject) => {
        setProjects([...projects, project]);
    }
    const updateProject = (project: IProject) => {
        setProjects(projects.map(p => p.id === project.id ? project : p));
    }
    const getProjectById = (id: string | undefined) => {
        return projects.find(project => project.id === id);
    }

    //Persist project state to local storage on change
    useEffect(() => {
        localStorage.setItem("storedProjects", JSON.stringify(projects));
        console.log(projects);
    }, [projects]);

    //Context avoids prop drilling for callbacks and global arguments
    const appContext: IAppContext = {
        projects,
        getProjectById: getProjectById,
        addProject: addProject,
        updateProject: updateProject
    }

    return (
        //Context provider allows children access to project handlers and state
        <AppContext.Provider value={appContext}>
            <BrowserRouter>
                <main className="flex flex-col">
                    <div className="p-2 top-0 position-sticky bg-white">
                        <img src="/logo.png" className="h-16 m-auto" />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        {/*Routes are no longer necessary here, but I like to keep it for consistency*/}
                        <Routes>
                            <Route path="/" element={<ProjectDashboard/>}/>
                        </Routes>
                    </div>
                </main>
            </BrowserRouter>
        </AppContext.Provider>
  );
}
