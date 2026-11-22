import {LabelledBox} from "../components/base/LabelledBox.tsx";
import {IProject} from "../models/Project.ts";

interface ProjectDetailsProps {
    project: IProject;
}

export function ProjectDetails(props: ProjectDetailsProps) {
    return (
        <LabelledBox label={"Project Details"}>
            <p>Status</p>
            <div className="flex justify-between">
                <h1>{props.project.title}</h1>
                <div className="flex items-center">
                    <img src="/person.png" width={32}/>
                    <p>{props.project.owner}</p>
                </div>
            </div>
            <p>StartDate</p>
            <hr/>
            <div className="flex items-start gap-2">
                <img src="/description.png" width={32}/>
                <p className="text-wrap">
                    {props.project.description}
                </p>
            </div>
        </LabelledBox>
    )
}