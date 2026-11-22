import {IProject} from "../models/Project.ts";
import {ProjectListItem} from "../components/project/ProjectListItem.tsx";
import {LabelledBox} from "../components/base/LabelledBox.tsx";
import {NewProjectForm} from "../components/project/NewProjectForm.tsx";
import {SubmitHandler} from "react-hook-form";
import {useState} from "react";

interface ProjectListProps
{
    onSubmit: SubmitHandler<IProject>;
    projects: IProject[];
}

export function ProjectList(props: ProjectListProps) {
    const listItems = props.projects.map(project =>
        <ProjectListItem {...project}/>);

    const [modalDisplay, setModalDisplay] = useState("none");

    return (
        <>
            <NewProjectForm onSubmit={props.onSubmit} isModal={true} displayMode={modalDisplay}/>
            <LabelledBox
                label={"Project List"}
                style={{width: "64em"}}>
                <button
                    onClick={() => setModalDisplay(modalDisplay == "block" ? "none" : "block")}
                    className={"primary"}>
                    Create
                </button>
                <ul>{listItems}</ul>
            </LabelledBox>
        </>
    )
}