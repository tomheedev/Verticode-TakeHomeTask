import {createContext} from "react";
import {IProject} from "./projectSchema.ts";

//Sub context models?
export interface IProjectDataContext {
    projects: IProject[];
    selectedProject: IProject | undefined;
    selectProject: (id: string) => void;
    addProject: (project: IProject) => void;
}

//Not sure if there's a better way to do this
export interface IAppContext {
    projects: IProject[];
    selectedProject: IProject | undefined;
    selectProject: (id: string) => void;
    addProject: (project: IProject) => void;
}

const AppContext = createContext<IAppContext | undefined>(undefined);

export default AppContext;