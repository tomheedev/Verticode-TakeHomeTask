import {IProject} from "../../models/Project.ts";
import "../../styles/list-item.css"

export function ProjectListItem(project: IProject) {
    return (
        <li style={{justifyItems: "center"}}>
            <p style={{maxWidth: "200px"}}>{project.title || "Title"}</p>
            <p>{project.owner || "Owner"}</p>
            <p>{project.startDate || "StartDate"}</p>
            <p>{project.status || "Status"}</p>
            <button>
                <img src="/open.png" width={24}/>
            </button>
        </li>
    )
}