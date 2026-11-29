import {IProject, StatusDisplayText} from "../../models/Project.ts";

interface ProjectCardProps {
    project: IProject;
    viewProject: (project: IProject) => void;
}

//Display project metadata in a card
export function ProjectCard(props : ProjectCardProps) {
    return (
        <div
            className="w-full rounded-lg bg-green-s p-2 shadow-md hover:scale-110 duration-200 ease-in-out">
            <div className="flex items-start justify-between mb-3 ml-1 mr-1 overflow-ellipsis">
                <div>
                    {props.project.title || <div style={{color: "var(--text-muted)"}}>Not Available</div>}
                </div>
                <button onClick={() => props.viewProject(props.project)} className="flex items-center gap-1"><img alt="open icon" src="/open.png" width={24}/></button>
            </div>
            <div className="flex items-start gap-2">
                <div className="w-full gap-3 border-2 rounded-lg p-2 overflow-ellipsis">
                    <div className="flex items-center gap-1">
                        <img alt="person icon" src="/person.png" width={24}/>
                        <div style={{fontSize: "16px"}}>{props.project.owner || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                    </div>
                    <div className="flex items-center gap-1">
                        <img alt="status icon" src="/check.png" width={24}/>
                        <div style={{fontSize: "16px"}}>{StatusDisplayText[props.project.status] || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                    </div>
                    <div className="flex items-center gap-1">
                        <img alt="calendar icon" src="/calendar.png" width={24}/>
                        <div style={{fontSize: "16px"}}>{props.project.startDate || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}