//Enum for project status, helps with type safety
export const StatusTypes = {
    toDo: "toDo",
    inProgress: "inProgress",
    completed: "completed"
}

type Status = typeof StatusTypes[keyof typeof StatusTypes];

export interface IProject {
    id: string | undefined;
    title: string;
    owner: string;
    status: Status;
    description: string;
    startDate: string;
}

//Mapping for status display text in UI
export const StatusDisplayText: Record<Status, string> = {
    completed: "Completed", inProgress: "In Progress", toDo: "To Do"
}
