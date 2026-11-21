import {Status} from "../types/project.ts";

export interface IProject {
    name: string;
    status: Status;
    description: string;
    startDate: string;
}