import {useForm} from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod';
import {useContext, useEffect, useState} from "react";
import AppContext from "../../models/AppContext.ts";
import {ProjectType, ProjectSchema} from "../../models/ProjectSchema.ts";
import {IProject, StatusDisplayText, StatusTypes} from "../../models/Project.ts";

interface ProjectFormProps {
    selectedProject?: IProject;
    setDisplayModal: (display: boolean) => void;
}

const defaultValues: IProject = {
    description: "", id: undefined, owner: "", startDate: "", status: StatusTypes.toDo, title: ""

}

//Displaying details via the form modal doesn't adhere strictly to the requirements, but I think made for a better UX.
export function ProjectDetailsModal(props: ProjectFormProps) {
    const context = useContext(AppContext);

    //Form state setup with zod validation
    const {register, handleSubmit, reset, formState: { errors }}
    = useForm<ProjectType>({resolver: zodResolver(ProjectSchema)});

    const [isEditable, setIsEditable] = useState(props.selectedProject == undefined);
    const [isNew, setIsNew] = useState(props.selectedProject == undefined);

    //Use effect determines the "mode" of the form based on whether a project is selected or not.
    useEffect(() => {
        if (props.selectedProject) {
            reset(props.selectedProject);
            setIsEditable(false);
            setIsNew(false);
        }
        else {
            reset(defaultValues);
            setIsEditable(true);
            setIsNew(true);
        }
    }, [props.selectedProject, reset])

    return (
        <form
            className="modal modal-animation"
            onSubmit={handleSubmit(data => {
                if (isNew)
                {
                    context?.addProject({...data, id: crypto.randomUUID()})
                } else
                {
                    context?.updateProject({...data, id: props.selectedProject?.id})
                }
                reset();
                props.setDisplayModal(false);
            })}>
            <div
                className="text-text bg-green h-min rounded-xl w-[38em]">
                <div className="flex flex-col">

                    {/*Title*/}
                    <div className="justify-end p-3">
                        <input className={`borderless-input text-2xl w-full ${errors.title ? "border-2 !border-red-500" : ""}`}
                               disabled={!isEditable}
                               placeholder={"Title"}
                               {...register("title")}/>
                        <span className="text-red-500 text-sm">{errors.title?.message}</span>
                    </div>

                    {/*Main content inputs*/}
                    <div className="pb-3 p-3 border-t-2 border-b-2 border-text-s">
                        <div className="flex min-h-[250px]">
                            {/*Description*/}
                            <textarea
                                className={`borderless-input bg-green-s w-full resize-none mr-3 ${errors.description ? "!border-2 !border-red-500" : ""}`}
                                disabled={!isEditable}
                                placeholder="Project Description"
                                {...register("description")}/>
                            {/*Metadata Inputs*/}
                            <div className="w-2/6">
                                <div className="meta-data-input-container w-full">
                                    <select className={`bordered-input ${errors.status ? "!border-2 !border-red-500" : ""}`} disabled={!isEditable}
                                            {...register("status")}>
                                        <option value={StatusTypes.toDo}>{StatusDisplayText[StatusTypes.toDo]}</option>
                                        <option value={StatusTypes.inProgress}>{StatusDisplayText[StatusTypes.inProgress]}</option>
                                        <option value={StatusTypes.completed}>{StatusDisplayText[StatusTypes.completed]}</option>
                                    </select>
                                    <input
                                        className={`bordered-input ${errors.owner ? "!border-2 !border-red-500" : ""}`}
                                        disabled={!isEditable}
                                        placeholder={"Owner"}
                                        {...register("owner")}/>
                                    <input
                                        type="date"
                                        className={`bordered-input ${errors.startDate ? "!border-2 !border-red-500" : ""}`}
                                        disabled={!isEditable}
                                        placeholder={"Date"}
                                        {...register("startDate")}/>
                                </div>
                                <span className="text-red-500 text-sm">{!errors.status && !errors.owner && !errors.startDate ? null : "Fields cannot be empty"}</span>
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-red-500 text-sm">{errors.description?.message}</span>
                        </div>

                    </div>

                    {/*Save Button*/}
                    <div className="flex justify-between pr-3 pl-3 p-1">
                        <button className={"button-secondary"} onClick={() => {props.setDisplayModal(false)}} type="button">Close</button>
                        {isEditable ?
                            <button className={"button-primary"} type="submit">Save</button>
                            : <button onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsEditable(true)
                            }} className={"button-primary"} type="button">Edit</button>}
                    </div>

                </div>
            </div>
        </form>
    )
}