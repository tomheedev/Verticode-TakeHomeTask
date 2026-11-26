export type Status = 'toDo' | 'inProgress' | 'completed';

export const StatusDisplayText: Record<Status, string> = {
    completed: "Completed", inProgress: "In Progress", toDo: "To Do"
}

export interface IProject {
    id: number;
    title: string;
    owner: string;
    status: Status;
    description: string;
    startDate: string;
}