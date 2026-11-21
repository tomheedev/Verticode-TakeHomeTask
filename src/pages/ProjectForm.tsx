import "../styles/project-form.css"
import {IProject} from "../models/Project.ts";
import {SubmitHandler, useForm} from "react-hook-form";

export function ProjectForm() {
    const { register, handleSubmit } = useForm<IProject>();

    const onSubmit: SubmitHandler<IProject> = (data) => {
        console.log(data);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("name")} type="text" placeholder="Project name" />
            <input {...register("description")} type="text" placeholder="Project description" />
            <button type="submit">Create</button>
        </form>
    )
}