import {IProject} from "../types/project.ts";
import {ProjectListItem} from "../components/project/ProjectListItem.tsx";
import {LabelledBox} from "../components/base/LabelledBox.tsx";

interface ProjectListProps
{
    projects: IProject[];
}

export function ProjectList(props: ProjectListProps) {
    const listItems = props.projects.map(project =>
        <ProjectListItem {...project} />);
    return (
        <LabelledBox
            label={"Project List"}
            style={{width: "64em"}}>
            <div>
                <ul>{listItems}</ul>
            </div>
        </LabelledBox>
    )
}