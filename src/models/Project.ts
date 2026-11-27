export type Status = 'toDo' | 'inProgress' | 'completed';

export const StatusDisplayText: Record<Status, string> = {
    completed: "Completed", inProgress: "In Progress", toDo: "To Do"
}

interface IProject {
    id: string;
    title: string;
    owner: string;
    status: Status;
    description: string;
    startDate: string;
}
