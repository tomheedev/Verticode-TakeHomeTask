import {IProject, StatusDisplayText} from "../../models/Project.ts";

interface ProjectDetailsProps {
    project: IProject | null;
}

export function ProjectPreview(props: ProjectDetailsProps) {
    return (
        <div>
            { !props.project ?
                <div className="flex flex-col gap-2 justify-center items-center"
                     style={{borderRadius: "3px", minHeight:"min-content", height: "190px", padding: "9px", backgroundColor: "var(--bg-s)"}}>
                    <h1 style={{fontSize: "24px", color: "var(--text-muted)"}}>
                        Select a project to preview
                    </h1>
                </div>
                :
                <div
                     style={{borderRadius: "3px", minHeight:"190px", height: "auto", padding: "9px", backgroundColor: "var(--bg-s)"}}>
                    <div className="flex items-start justify-between mb-3">
                        <h1>
                            {props.project?.title || <div style={{color: "var(--text-muted)"}}>Not Available</div>}
                        </h1>
                        <button className="flex items-center gap-1"><img alt="open icon" src="/open.png" width={24}/></button>
                    </div>
                    <div className="flex items-start gap-2">
                        <div style={{flex: "1"}} className="flex flex-col gap-3 border-2 rounded-lg p-2">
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
            }
        </div>
    )
}