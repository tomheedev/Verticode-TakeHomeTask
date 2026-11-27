import {useForm} from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod';
import {useContext} from "react";
import AppContext from "../../models/AppContext.ts";
import {ProjectType, projectSchema} from "../../models/projectSchema.ts";

interface ProjectFormProps {
    displayMode: string;
    setDisplayMode: (display: string) => void;
}

export function ProjectFormModal(props: ProjectFormProps) {
    const context = useContext(AppContext);
    const {register, handleSubmit, reset, formState: { isDirty }} =
        useForm<ProjectType>({
            resolver: zodResolver(projectSchema)});

    const modal = document.getElementById("modal");

    window.onclick = function(event){
        if (event.target == modal && !isDirty) {
            props.setDisplayMode("none");
        }
    }

    return (
        <form
            id="modal"
            className="modal modal-animation modal-background"
            style={{display: props.displayMode}}
            onSubmit={handleSubmit(data => {
                context?.addProject({...data, id: crypto.randomUUID()})
                reset();
                props.setDisplayMode("none");
            })}>
            <div
                className="text-text-primary bg-bg-primary h-min rounded-xl w-[42em]">
                <div className="flex flex-col">
                    <div className="justify-end p-3">
                        <input className="borderless-input text-2xl w-full"
                               placeholder={"Title"}
                               {...register("title")}/>
                    </div>
                    <div className="flex pb-3 p-3 border-t-2 border-b-2 border-text-secondary">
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
                        <button className={"button-secondary"} onClick={() => {props.setDisplayMode("none"); reset()}} type="button">Close</button>
                        <button className={"button-primary"} type="submit">Save</button>
                    </div>
                </div>
            </div>
        </form>
    )
}