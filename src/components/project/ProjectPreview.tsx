import {StatusDisplayText} from "../../models/Project.ts";
import {useContext} from "react";
import AppContext from "../../models/AppContext.ts";

export function ProjectPreview() {
    const context = useContext(AppContext);
    return (
        <div>
            { !context?.selectedProject ?
                <div className="h-auto flex-col gap-2 justify-center items-center"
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
                            {context.selectedProject?.title || <div style={{color: "var(--text-muted)"}}>Not Available</div>}
                        </h1>
                        <button className="flex items-center gap-1"><img alt="open icon" src="/open.png" width={24}/></button>
                    </div>
                    <div className="flex items-start gap-2">
                        <div style={{flex: "1"}} className="flex flex-col gap-3 border-2 rounded-lg p-2">
                            <div className="flex items-center gap-1">
                                <img alt="person icon" src="/person.png" width={24}/>
                                <div style={{fontSize: "16px"}}>{context.selectedProject.owner || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                            </div>
                            <div className="flex items-center gap-1">
                                <img alt="status icon" src="/check.png" width={24}/>
                                <div style={{fontSize: "16px"}}>{StatusDisplayText[context.selectedProject.status] || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                            </div>
                            <div className="flex items-center gap-1">
                                <img alt="calendar icon" src="/calendar.png" width={24}/>
                                <div style={{fontSize: "16px"}}>{context.selectedProject.startDate || <div style={{color: "var(--text-muted)"}}>Not Available</div>}</div>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}