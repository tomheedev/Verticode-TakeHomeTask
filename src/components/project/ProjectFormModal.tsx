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
    const {register, handleSubmit, reset, getValues} = useForm<IProject>();

    const modal = document.getElementById("modal");

    window.onclick = function(event){
        if (event.target == modal && JSON.stringify(getValues()) == JSON.stringify(defaultFormValues)) {
            reset(defaultFormValues);
            props.setDisplayMode("none");
        }
    }

    return (
        <form
            id="modal"
            className="modal modal-animation modal-background"
            style={{display: props.displayMode}}
            onSubmit={handleSubmit(data => {
                props.onSubmit(data);
                reset(defaultFormValues);
                props.setDisplayMode("none");
            })}>
            <div
                className="text-text-primary bg-bg-primary rounded-xl h-fit w-[56em]">
                <div className="flex flex-col h-[24em]">
                    <div className="justify-end p-3">
                        <input className="borderless-input text-2xl w-full"
                               placeholder={"Title"}
                               {...register("title")}/>
                    </div>
                    <div className="flex flex-1 pb-3 p-3 border-t-2 border-b-2 border-text-secondary h-full">
                        {/*Description*/}
                        <textarea
                            className="borderless-input bg-bg-secondary w-full resize-none mr-3"
                            placeholder="Project Description"
                            {...register("description")}/>
                        <div className="w-2/6">
                            <div className="meta-data-input-container">
                                <input
                                    className="bordered-input"
                                    placeholder={"Status"}
                                    {...register("status")}/>
                                <input
                                    className="bordered-input"
                                    placeholder={"Owner"}
                                    {...register("owner")}/>
                                <input
                                    type="date"
                                    className="bordered-input [text-autospace:normal]"
                                    placeholder={"Date"}
                                    {...register("startDate")}/>
                            </div>
                        </div>
                    </div>

                    {/*Save Button*/}
                    <div className="flex justify-between pr-3 pl-3 p-1">
                        <button className={"button-secondary"} onClick={() => {props.setDisplayMode("none"); reset(defaultFormValues)}} type="button">Close</button>
                        <button className={"button-primary"} type="submit">Save</button>
                    </div>
                </div>
            </div>
        </form>
    )
}