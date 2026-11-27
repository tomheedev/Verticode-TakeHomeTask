import {ProjectFormModal} from "./ProjectFormModal.tsx";
import {useContext, useState} from "react";
import AppContext from "../../models/AppContext.ts";

export function ProjectDashboard() {
    const context = useContext(AppContext);
    const [modalDisplayMode, setModalDisplayMode] = useState("none");

    return (
        <>
            <ProjectFormModal displayMode={modalDisplayMode} setDisplayMode={setModalDisplayMode}/>
            <div className="content-container">

            </div>
        </>
    )
}