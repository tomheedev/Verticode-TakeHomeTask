import {IProject, StatusDisplayText} from "../models/Project.ts";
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
    const [modalDisplayMode, setModalDisplayMode] = useState("none");
    const [currentProject, setCurrentProject] = useState<IProject | null>(null);

    const selectProject = (project: IProject) => {
        setCurrentProject(project);
    }

    const listItems = props.projects.map(project =>
        <ProjectListItem project={project} key={project.title} selectProject={selectProject}/>);

    return (
        <>
            <ProjectFormModal onSubmit={props.onSubmit} displayMode={modalDisplayMode} setDisplayMode={setModalDisplayMode}/>
            <LabelledBox
                label={"Project List"}
                style={{width: "64em", margin: "0", minHeight: "100vh", height: "auto"}}>
                <div className="flex justify-end">
                    <button
                        className={"input-primary mt-2"}
                        onClick={() => setModalDisplayMode(modalDisplayMode == "flex" ? "none" : "flex")}>
                        Add
                    </button>
                </div>
                <div
                    className="flex items-start gap-2 border-t-2 border-text-secondary">
                    <div style={{flex: "2"}}>
                        { listItems.length == 0 ?
                            <div className="flex flex-col items-center justify-center mt-2 text-text-secondary">
                                { listItems.length == 0 && <h1 style={{fontSize: "18px"}}>Add a New Project</h1>}
                            </div> :
                            <table className="w-full text-left mt-2">
                                <thead className="text-text-secondary">
                                <tr>
                                    <th>Title</th>
                                    <th>Status</th>
                                </tr>
                                </thead>
                                <tbody>
                                {props.projects.map(item => {
                                    return (
                                        <tr key={item.title}>
                                            <td className="p-1 border-b-2 border-text-secondary">{item.title || "Not Available"}</td>
                                            <td className="p-1 border-b-2 border-text-secondary">{StatusDisplayText[item.status] || "Not Available"}</td>
                                            <td className="p-1 border-b-2 border-text-secondary text-end"><button onClick={() => selectProject(item)}><img src="/preview.png" width={24}/></button></td>
                                        </tr>
                                    )
                                })}
                                </tbody>
                            </table>
                        }
                    </div>

                    <div style={{flex: "2"}}>
                        <ProjectPreview project={currentProject}/>
                    </div>
                </div>
            </LabelledBox>
        </>
    )
}