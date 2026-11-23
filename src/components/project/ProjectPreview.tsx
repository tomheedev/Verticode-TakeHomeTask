import {IProject} from "../../models/Project.ts";

interface ProjectDetailsProps {
    project: IProject | null;
}

export function ProjectPreview(props: ProjectDetailsProps) {
    return (
        <div
            className="flex flex-col gap-2"
            style={{borderRadius: "3px", minHeight:"min-content", height: "auto", padding: "9px", backgroundColor: "var(--bg-s)"}}>
            <h1>
                {props.project?.title || <div style={{color: "var(--text-muted)"}}>No Title Available</div>}
            </h1>
            <hr/>
            <div className="flex items-start gap-2">
                <div style={{flex: "1"}} className="flex flex-col gap-2">
                    <div className="flex items-center gap-1">
                        <img alt="person icon" src="/person.png" width={24}/>
                        <div style={{fontSize: "16px"}}>Owner</div>
                    </div>
                    <div className="flex items-center gap-1">
                        <img alt="status icon" src="/check.png" width={24}/>
                        <div style={{fontSize: "16px"}}>Status</div>
                    </div>
                    <div className="flex items-center gap-1">
                        <img alt="calendar icon" src="/calendar.png" width={24}/>
                        <div style={{fontSize: "16px"}}>Start Date</div>
                    </div>
                </div>
                <button><img alt="open icon" src="/open.png" width={24}/></button>
            </div>
        </div>
    )
}