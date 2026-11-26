import {IProject, StatusDisplayText} from "../../models/Project.ts";

interface ProjectListItemProps {
    project: IProject;
    selectProject: (project: IProject) => void;
}

export function ProjectListItem(props: ProjectListItemProps) {
    return (
        <li
            style={{borderBottom: "2px solid var(--text-muted)"}}
            className={"flex justify-between p-2"}>
            <p>{props.project.title || "Title"}</p>
            <p>{StatusDisplayText[props.project.status] || "Status"}</p>
            <button onClick={() => props.selectProject(props.project)}>
                <img src="/preview.png" width={24}/>
            </button>
        </li>
    )
}