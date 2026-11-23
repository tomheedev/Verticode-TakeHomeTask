import {IProject} from "../../models/Project.ts";
import "../../styles/list-item.css"

interface ProjectListItemProps {
    project: IProject;
    selectProject: (project: IProject) => void;
}

export function ProjectListItem(props: ProjectListItemProps) {
    return (
        <li className={"flex justify-between"}>
            <p>{props.project.title || "Title"}</p>
            <p>{props.project.status || "Status"}</p>
            <button onClick={() => props.selectProject(props.project)}>
                <img src="/preview.png" width={24}/>
            </button>
        </li>
    )
}