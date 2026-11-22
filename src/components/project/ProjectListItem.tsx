import {IProject} from "../../types/project.ts";
import "../../styles/list-item.css"

export function ProjectListItem(project: IProject) {
    return (
        <li>
            <p style={{maxWidth: "200px"}}>{project.title || "Title"}</p>
            <p>{project.owner || "Owner"}</p>
            <p>{project.startDate || "StartDate"}</p>
            <p>{project.status || "Status"}</p>
        </li>
    )
}