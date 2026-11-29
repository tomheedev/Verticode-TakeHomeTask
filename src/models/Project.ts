export const StatusTypes = {
    toDo: "toDo",
    inProgress: "inProgress",
    completed: "completed"
}

type Status = typeof StatusTypes[keyof typeof StatusTypes];

export const StatusDisplayText: Record<Status, string> = {
    completed: "Completed", inProgress: "In Progress", toDo: "To Do"
}

export interface IProject {
    id: string | undefined;
    title: string;
    owner: string;
    status: Status;
    description: string;
    startDate: string;
}
