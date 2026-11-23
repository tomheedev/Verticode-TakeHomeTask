import {IProject} from "../models/Project.ts";
import {ProjectListItem} from "../components/project/ProjectListItem.tsx";
import {LabelledBox} from "../components/base/LabelledBox.tsx";
import {ProjectFormModal} from "../components/project/ProjectFormModal.tsx";
import {SubmitHandler} from "react-hook-form";
import {useState} from "react";
import {ProjectPreview} from "../components/project/ProjectPreview.tsx";

interface ProjectListProps
{
    onSubmit: SubmitHandler<IProject>;
    projects: IProject[];
}

export function ProjectList(props: ProjectListProps) {
    const [modalDisplay, setModalDisplay] = useState("none");
    const [currentProject, setCurrentProject] = useState<IProject | null>(null);

    const selectProject = (project: IProject) => {
        setCurrentProject(project);
        console.log(currentProject);
    }

    const listItems = props.projects.map(project =>
        <ProjectListItem project={project} selectProject={selectProject}/>);

    return (
        <>
            <ProjectFormModal onSubmit={props.onSubmit} displayMode={modalDisplay}/>
            <LabelledBox
                label={"Project List"}
                style={{width: "64em", margin: "0", minHeight: "100vh", height: "auto"}}>
                <button
                    style={{marginTop: "18px", alignSelf: "start"}}
                    onClick={() => setModalDisplay(modalDisplay == "flex" ? "none" : "flex")}
                    className={"primary"}>
                    Add
                </button>
                <div
                    className="flex items-start gap-2"
                    style={{width: "100%", height: "100%"}}>
                    <div style={{flex: "2"}}>
                        <ul style={{borderBottom: "2px solid var(--text-muted)"}}>{listItems}</ul>
                        <div style={{display: "flex", alignItems: "center", justifyContent: "center", marginTop: "16px", color: "var(--text-muted)"}}>
                            { listItems.length == 0 && <p>Add a New Project</p>}
                        </div>
                    </div>

                    <div style={{flex: "2"}}>
                        <ProjectPreview project={currentProject}/>
                    </div>
                </div>
            </LabelledBox>
        </>
    )
}