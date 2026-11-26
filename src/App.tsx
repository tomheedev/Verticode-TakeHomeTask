import {IProject} from "./models/Project.ts";
import {useEffect, useState} from "react";
import {ProjectList} from "./pages/ProjectList.tsx";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {ProjectDetails} from "./components/project/ProjectDetails.tsx";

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
      <BrowserRouter>
          <main className="flex flex-col">
              <div className="p-2 top-0 position-sticky bg-white">
                  <img src="/logo.png" className="h-16 m-auto" />
              </div>
              <div className="flex flex-col items-center justify-center">
                  <Routes>
                      <Route path="/" element={<ProjectList onSubmit={addProject} projects={projects}/>}/>
                      <Route path="/d" element={<ProjectDetails/>}/>
                  </Routes>
              </div>
          </main>
      </BrowserRouter>
  );
}
