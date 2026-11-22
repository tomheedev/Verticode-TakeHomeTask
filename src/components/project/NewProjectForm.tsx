import {LabelledBox} from "../base/LabelledBox.tsx";
import {InlineEditable} from "../base/InlineEditable.tsx";
import "../../styles/project-form.css"
import {useState} from "react";
import {SubmitHandler, useForm} from "react-hook-form";
import {IProject} from "../../types/project.ts";

interface ProjectFormProps {
    onSubmit: SubmitHandler<IProject>;
}

export function NewProjectForm(props: ProjectFormProps) {
    const {register, handleSubmit} = useForm<IProject>();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [owner, setOwner] = useState("");

     return (
         <form onSubmit={handleSubmit(props.onSubmit)}>
             <LabelledBox label={"New Project"}>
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
                         text={title}>
                         <input {...register("title")} style={{resize: "none", width: "100%", backgroundColor: "#054c3e"}}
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
                         style={{boxSizing: "border-box", fieldSizing: "content", width: "100%"}}
                         text={description}>
                         <textarea
                             {...register("description")}
                             value={description} onChange={(e) => setDescription(e.target.value)}/>
                     </InlineEditable>
                 </div>

                 {/*Save (submit) Button*/}
                 <button className={"flex justify-end"} type="submit">Save</button>
             </LabelledBox>
         </form>
     )
 }