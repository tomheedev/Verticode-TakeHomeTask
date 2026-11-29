import {ProjectDetailsModal} from "../components/project/ProjectDetailsModal.tsx";
import {useContext, useState} from "react";
import AppContext from "../models/AppContext.ts";
import {ProjectCard} from "../components/project/ProjectCard.tsx";
import {IProject} from "../models/Project.ts";

export function ProjectDashboard() {
    const context = useContext(AppContext);

    //Project details modal states
    const [displayModal, setDisplayModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState<IProject | undefined>(undefined);

    //Callbacks for details modal
    const addProject = () => {
        setDisplayModal(true);
        setSelectedProject(undefined);
    }
    const viewProject = (project: IProject) => {
        setDisplayModal(true);
        setSelectedProject(project);
    }

    //Project card mapping
    const projectCards = context?.projects.map(project =>
        <ProjectCard viewProject={viewProject} project={project} key={project.id}/>);

    return (
        <>
            {/*Conditional rendering of the project details modal, this was WAY better than changing the display and handles reset
            more cleanly than the previous implementation*/}
            { displayModal ?  <ProjectDetailsModal setDisplayModal={setDisplayModal} selectedProject={selectedProject}/> : null}
            <div className="content-container pl-8 pr-8">
                <div className="flex justify-end items-center gap-2 m-4">
                    <div className="text-3xl w-full">Project Dashboard</div>
                    <button
                        className={"button-primary w-[12em]"}
                        onClick={() => {
                            setDisplayModal(true);
                            addProject()}}>
                        Add a Project
                    </button>
                </div>

                <div>
                    <div className="border-t-2 border-text-s w-full">
                        {/*Grid layout for project cards, changeable on window size*/}
                        <div className="grid grid-cols-4 max-[1300px]:grid-cols-3 max-[950px]:grid-cols-2 gap-4 p-4 pt-6">
                            { projectCards?.length == 0 ?
                                <div className="text-2xl col-span-4 text-center text-text-s">No Projects Available</div>
                                : projectCards}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}