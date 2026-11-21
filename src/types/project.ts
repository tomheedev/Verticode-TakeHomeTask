export type Status = 'toDo' | 'inProgress' | 'completed';

export interface IProject {
    title: string;
    owner: string;
    status: Status;
    description: string;
    startDate: string;
}