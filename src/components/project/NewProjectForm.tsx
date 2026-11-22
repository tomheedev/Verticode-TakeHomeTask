import {LabelledBox} from "../base/LabelledBox.tsx";
import {InlineEditable} from "../base/InlineEditable.tsx";
import "../../styles/project-form.css"
import {useState} from "react";
import {SubmitHandler, useForm} from "react-hook-form";
import {IProject} from "../../models/Project.ts";

interface ProjectFormProps {
    onSubmit: SubmitHandler<IProject>;
    projectDetails?: IProject;
    isModal?: boolean;
    displayMode?: string;
    className?: string;
}

export function NewProjectForm(props: ProjectFormProps) {
    const {register, handleSubmit} = useForm<IProject>();

    const [ isEditable, setIsEditable ] = useState(true);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    // const [date, setDate] = useState("");
    // const [owner, setOwner] = useState("");

     return (
         <form
             style={{display: props.displayMode}}
             className={(props.isModal ? "modal" : "")}
             onSubmit={handleSubmit(props.onSubmit)}>
             <LabelledBox
                 label={"New Project"}
                 style={{width: "48em"}}>
                 {/*Status and Owner*/}
                 <div className="flex justify-between items-center">
                     <p>Status</p>
                     <div className="flex items-center justify-end">
                         <img src="/person.png" width={32}/>
                         <p>Owner</p>
                     </div>
                 </div>

                 {/*Title*/}
                 <h1>
                     <InlineEditable
                         isEditable={isEditable}
                         text={title}>
                         <input {...register("title")}
                                value={title} onChange={(e) => setTitle(e.target.value)}/>
                     </InlineEditable>
                 </h1>

                 {/*Start Date*/}
                 <p>StartDate</p>

                 <hr/>

                 {/*Start Date*/}
                 <div className="flex items-start gap-2">
                     <img src="/description.png" width={32}/>
                     <InlineEditable
                         isEditable={isEditable}
                         style={{boxSizing: "border-box", fieldSizing: "content", width: "100%"}}
                         text={description}>
                         <textarea
                             {...register("description")}
                             value={description} onChange={(e) => setDescription(e.target.value)}/>
                     </InlineEditable>
                 </div>

                 {/*Edit/Save Button*/}
                 <div className="flex justify-end gap-2">
                     {
                         isEditable ?
                             <button onClick={() => setIsEditable(false)} className={"primary"} type="button">Save</button>
                             :
                             <button onClick={() => setIsEditable(true)} className={"primary flex justify-end"} type="submit">Edit</button>
                     }
                 </div>

             </LabelledBox>
         </form>
     )
 }