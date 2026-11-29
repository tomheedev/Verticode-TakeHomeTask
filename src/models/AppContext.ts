import {createContext} from "react";
import {IProject} from "./Project.ts";

export interface IAppContext {
    projects: IProject[];
    getProjectById: (id: string | undefined) => IProject | undefined;
    addProject: (project: IProject) => void;
    updateProject: (project: IProject) => void;
}

export const AppContext = createContext<IAppContext | undefined>(undefined);

export default AppContext;