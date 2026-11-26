import {LabelledBox} from "../base/LabelledBox.tsx";
import {SubmitHandler, useForm} from "react-hook-form";
import {IProject} from "../../models/Project.ts";

interface ProjectFormProps {
    onSubmit: SubmitHandler<IProject>;
    displayMode: string;
    setDisplayMode: (display: string) => void;
}

const defaultFormValues: IProject = {
    description: "", id: 0, owner: "", startDate: "", status: "toDo", title: "",
}

export function ProjectFormModal(props: ProjectFormProps) {
    const {register, handleSubmit, reset} = useForm<IProject>();

    const modal = document.getElementById("modal");

    window.onclick = function(event){
        if (event.target == modal) {
            reset(defaultFormValues);
            props.setDisplayMode("none");
        }
    }

    return (
        <form
            id="modal"
            className="modal"
            style={{display: props.displayMode}}
            onSubmit={handleSubmit(data => {
                props.onSubmit(data);
                reset(defaultFormValues);
                props.setDisplayMode("none");
            })}>
            <LabelledBox
                label={"New Project"}
                style={{width: "48em"}}>

                <div className="flex justify-between pt-2 pb-1">
                    {/*Title*/}
                    <span className="text-2xl">
                        <input
                            type="text"
                            className="bg-transparent outline-none placeholder:text-text-secondary"
                            placeholder="Project Title"
                            {...register("title")}/>
                    </span>

                    <div className="justify-end text-right space-y-3">
                        {/*Owner*/}
                        <div>
                            <input
                                type="text"
                                className="bg-transparent outline-none text-right placeholder:text-text-secondary"
                                placeholder="Owner"
                                {...register("owner")}/>
                        </div>

                        {/*Status*/}
                        <div>
                            <select
                                id="status"
                                className="bg-transparent text-right placeholder:text-text-secondary"
                                {...register("status")}>
                                <option value={""} disabled selected>Status</option>
                                <option value={"toDo"}>To Do</option>
                                <option value={"inProgress"}>In Progress</option>
                                <option value={"completed"}>Compeleted</option>
                            </select>
                        </div>

                        {/*Date*/}
                        <div>
                            <input
                                type="date"
                                className="bg-transparent outline-none text-right  placeholder:text-text-secondary"
                                {...register("startDate")}/>
                        </div>

                    </div>
                </div>

                <hr/>

                {/*Description*/}
                <div style={{display: "inline", float: "left"}}>
                    <textarea
                        className="bg-transparent outline-none w-full pt-2 resize-none placeholder:text-text-secondary h-28"
                        placeholder="Project Description"
                        {...register("description")}/>
                </div>

                {/*Save Button*/}
                <div className="flex items-center gap-2 justify-between">
                    <button className={"input-secondary"}  onClick={() => {props.setDisplayMode("none"); reset(defaultFormValues)}} type="button">Close</button>
                    <button className={"input-primary"} type="submit">Save</button>
                </div>
            </LabelledBox>
        </form>
    )
}

// <div className="flex-col items-end space-y-5 mt-4 mb-4">
//     {/*Title*/}
//     <input
//         type="text"
//         className="bg-transparent border-none outline-none placeholder:text-text-secondary"
//         placeholder="Project Title"
//         {...register("title")}/>
//
//     {/*Owner*/}
//     <div className="flex items-center">
//         <input
//             type="text"
//             className="bg-transparent border-none outline-none placeholder:text-text-secondary"
//             placeholder="Owner"
//             {...register("owner")}/>
//     </div>
//
//     {/*Status & Start Date*/}
//     <select
//         id="status"
//         className="bg-transparent border-none outline-none placeholder:text-text-secondary"
//         {...register("status")}>
//         <option value={""} disabled selected>Status</option>
//         <option value={"toDo"}>To Do</option>
//         <option value={"inProgress"}>In Progress</option>
//         <option value={"completed"}>Compeleted</option>
//     </select>
//     <br/>
//     <input
//         type="date"
//         className="bg-transparent border-none outline-none placeholder:text-text-secondary mb-4"
//         {...register("startDate")}/>
// </div>
//
// <hr/>
//
// {/*Description*/}
// <div style={{display: "inline", float: "left"}}>
//                     <textarea
//                         className="bg-transparent border-none outline-none w-full p-2 resize-none placeholder:text-text-secondary h-32"
//                         placeholder="Project Description"
//                         {...register("description")}/>
// </div>