import {ProjectFormModal} from "../components/project/ProjectFormModal.tsx";
import {useContext, useState} from "react";
import {ProjectPreview} from "../components/project/ProjectPreview.tsx";
import AppContext from "../models/AppContext.ts";


export function ProjectList() {
    const context = useContext(AppContext);
    //Manages modal display
    const [modalDisplayMode, setModalDisplayMode] = useState("none");

    //TODO: These should be moved into an app context

    return (
        <>
            <ProjectFormModal displayMode={modalDisplayMode} setDisplayMode={setModalDisplayMode}/>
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
                        { context?.projects.length == 0 ?
                            <div className="flex flex-col items-center justify-center mt-2 text-text-secondary">
                                { context?.projects.length == 0 && <h1 style={{fontSize: "18px"}}>Add a New Project</h1>}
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
                                    {context!.projects.map(item => {
                                        return (
                                            <tr key={item.title}>
                                                <td className="table-data">{item.title || "Not Available"}</td>
                                                <td className="table-data">{item.status || "Not Available"}</td>
                                                <td className="table-data text-end"><button onClick={() => context!.selectProject(item.id)}><img src="/preview.png" width={24}/></button></td>
                                            </tr>
                                        )
                                    })}
                                    </tbody>
                                </table>
                            </div>
                        }
                    </div>

                    <div className="w-[40%]">
                        <ProjectPreview/>
                    </div>
                </div>
            </div>
        </>
    )
}