import {LabelledBox} from "../base/LabelledBox.tsx";
import {InlineEditable} from "../base/InlineEditable.tsx";
import "../../styles/project-form.css"
import {useState} from "react";
import {SubmitHandler, useForm} from "react-hook-form";
import {IProject} from "../../models/Project.ts";

interface ProjectFormProps {
    onSubmit: SubmitHandler<IProject>;
    projectDetails?: IProject;
    displayMode?: string;
}

export function ProjectFormModal(props: ProjectFormProps) {
    const {register, handleSubmit} = useForm<IProject>();

    const [ isEditable, setIsEditable ] = useState(true);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    // const [date, setDate] = useState("");
    // const [owner, setOwner] = useState("");

    return (
        <form
            className="modal"
            style={{display: props.displayMode}}
            onSubmit={handleSubmit(props.onSubmit)}>
            <LabelledBox
                label={"New Project"}
                style={{width: "48em"}}>
                {/*Owner*/}
                <div style={{marginTop: "16px"}}
                    className="flex items-center gap-1">
                    <img alt="person icon" src="/person.png" width={24}/>
                    <div style={{fontSize: "16px"}}>Owner</div>
                </div>

                {/*Title*/}
                <h1>
                    <InlineEditable
                        placeholder="Title"
                        isActive={isEditable}
                        text={title}>
                        <input
                            {...register("title")}
                            value={title} onChange={(e) => setTitle(e.target.value)}/>
                    </InlineEditable>
                </h1>

                {/*Start Date*/}
                <div className="flex items-center gap-1">
                    <img alt="status icon" src="/check.png" width={24}/>
                    <div style={{fontSize: "16px"}}>Status</div>
                </div>
                <div className="flex items-center gap-1">
                    <img alt="calendar icon" src="/calendar.png" width={24}/>
                    <div style={{fontSize: "16px"}}>Start Date</div>
                </div>

                <hr/>

                {/*Description*/}
                <p
                    style={{display: "inline", float: "left"}}>
                    <InlineEditable
                        placeholder="Description"
                        isActive={isEditable}
                        text={description}>
                         <textarea
                             {...register("description")}
                             value={description} onChange={(e) => setDescription(e.target.value)}/>
                    </InlineEditable>
                </p>

                {/*Edit/Save Button*/}
                <button onClick={() => setIsEditable(false)} className={"primary"} type="submit">Save</button>

            </LabelledBox>
        </form>
    )
}