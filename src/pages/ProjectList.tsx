import {IProject, StatusDisplayText} from "../models/Project.ts";
import {ProjectListItem} from "../components/project/ProjectListItem.tsx";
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
    //Manages modal display
    const [modalDisplayMode, setModalDisplayMode] = useState("none");

    //TODO: These should be moved into an app context
    const [currentProject, setCurrentProject] = useState<IProject | null>(null);

    const selectProject = (project: IProject) => {
        setCurrentProject(project);
    }

    const listItems = props.projects.map(project =>
        <ProjectListItem project={project} key={project.title} selectProject={selectProject}/>);

    return (
        <>
            <ProjectFormModal onSubmit={props.onSubmit} displayMode={modalDisplayMode} setDisplayMode={setModalDisplayMode}/>
            <div className="content-container p-8">
                <div className="text-2xl w-full">Project List</div>
                <div className="flex justify-end">
                    <button
                        className={"button-primary"}
                        onClick={() => setModalDisplayMode(modalDisplayMode == "flex" ? "none" : "flex")}>
                        Add
                    </button>
                </div>
                <div className="flex items-start gap-2 border-t-2 border-text-secondary pt-2">
                    <div className="flex-1">
                        { listItems.length == 0 ?
                            <div className="flex flex-col items-center justify-center mt-2 text-text-secondary">
                                { listItems.length == 0 && <h1 style={{fontSize: "18px"}}>Add a New Project</h1>}
                            </div> :
                            <div className="scrollbar">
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
                                                <td className="table-data">{item.title || "Not Available"}</td>
                                                <td className="table-data">{StatusDisplayText[item.status] || "Not Available"}</td>
                                                <td className="table-data text-end"><button onClick={() => selectProject(item)}><img src="/preview.png" width={24}/></button></td>
                                            </tr>
                                        )
                                    })}
                                    </tbody>
                                </table>
                            </div>
                        }
                    </div>

                    <div className="w-[40%]">
                        <ProjectPreview project={currentProject}/>
                    </div>
                </div>
            </div>
        </>
    )
}